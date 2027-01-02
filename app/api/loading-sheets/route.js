import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { auth } from "@/auth";
import { dbConnect } from "@/lib/mongodb";
import LoadingSheet from "@/models/LoadingSheet";
import Manifest from "@/models/Manifest";
import Booking from "@/models/Booking";
import {
  getNextLoadingSheetNumber,
  serializeLoadingSheet,
  summarizeLoadingBookings,
} from "@/lib/loadingSheetService";
import { isAdmin } from "@/lib/apiAuth";
import { serializeManifest } from "@/lib/manifestService";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();
  const sheets = await LoadingSheet.find({}).sort({ createdAt: -1 }).lean();

  return NextResponse.json({
    sheets: sheets.map(serializeLoadingSheet),
  });
}

export async function POST(req) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isAdmin(session)) {
    return NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const lrNumbers = [...new Set(
    (Array.isArray(body.lrNumbers) ? body.lrNumbers : [])
      .map((value) => String(value || "").trim())
      .filter(Boolean),
  )];

  if (!lrNumbers.length) {
    return NextResponse.json({ error: "Select at least one booking" }, { status: 400 });
  }

  const fromBranch = String(body.fromBranch || "").trim();
  const toBranch = String(body.toBranch || "").trim();
  const truckNumber = String(body.truckNumber || "").trim();
  const driverName = String(body.driverName || "").trim();
  if (!fromBranch || !toBranch || !truckNumber || !driverName) {
    return NextResponse.json(
      { error: "From branch, to branch, truck number, and driver name are required." },
      { status: 400 },
    );
  }

  await dbConnect();

  const bookings = await Booking.find({ lrNumber: { $in: lrNumbers } }).lean();
  if (bookings.length !== lrNumbers.length) {
    return NextResponse.json({ error: "One or more bookings were not found" }, { status: 400 });
  }

  const blocked = bookings.filter((booking) => (
    booking.manifestId
    || booking.loadingSheetId
    || !["booked", "pending"].includes(String(booking.status || "").trim().toLowerCase())
  ));
  if (blocked.length) {
    return NextResponse.json(
      { error: `Already assigned or not pending/booked: ${blocked.map((booking) => booking.lrNumber).join(", ")}` },
      { status: 409 },
    );
  }

  let manifestNumber = String(body.manifestNumber || "").trim();
  if (!manifestNumber) {
    manifestNumber = await getNextLoadingSheetNumber(LoadingSheet, Manifest);
  }

  const exists = await Promise.all([
    LoadingSheet.findOne({ manifestNumber }).select("_id").lean(),
    Manifest.findOne({ manifestNumber }).select("_id").lean(),
  ]);
  if (exists.some(Boolean)) {
    return NextResponse.json({ error: "Manifest number already exists" }, { status: 409 });
  }

  const parsedDate = body.date ? new Date(body.date) : new Date();
  if (Number.isNaN(parsedDate.getTime())) {
    return NextResponse.json({ error: "Invalid manifest date" }, { status: 400 });
  }
  const totals = summarizeLoadingBookings(bookings);
  const sheetId = new mongoose.Types.ObjectId();
  const manifestId = new mongoose.Types.ObjectId();
  const trackingTimestamp = new Date();
  let sheet;
  let manifest;

  const rollbackBookings = async () => {
    await Booking.bulkWrite(bookings.map((booking) => ({
      updateOne: {
        filter: {
          _id: booking._id,
          manifestId,
          loadingSheetId: sheetId,
        },
        update: {
          $set: { status: booking.status || "Booked" },
          $unset: {
            manifestId: "",
            manifestNumber: "",
            loadingSheetId: "",
            loadingSheetNumber: "",
          },
          $pull: {
            trackingHistory: {
              event: "Manifest Created",
              timestamp: trackingTimestamp,
            },
          },
        },
      },
    })));
  };

  try {
    const sharedData = {
      manifestNumber,
      date: parsedDate,
      departureTime: String(body.departureTime || "").trim(),
      fromBranch,
      toBranch,
      truckNumber,
      driverName,
      driverMobile: String(body.driverMobile || "").trim(),
      bookingIds: bookings.map((booking) => booking._id),
      lrNumbers,
      ...totals,
      status: "Draft",
      createdBy: session.user.id,
    };

    [sheet, manifest] = await Promise.all([
      LoadingSheet.create({ ...sharedData, _id: sheetId, manifestId }),
      Manifest.create({
        ...sharedData,
        _id: manifestId,
        loadingSheetId: sheetId,
        transporterName: String(body.transporterName || "").trim(),
        notes: String(body.notes || "").trim(),
      }),
    ]);

    const assignment = await Booking.updateMany(
      {
        _id: { $in: bookings.map((booking) => booking._id) },
        manifestId: null,
        loadingSheetId: null,
        status: { $regex: /^(booked|pending)$/i },
      },
      {
        $set: {
          manifestId,
          manifestNumber,
          loadingSheetId: sheetId,
          loadingSheetNumber: manifestNumber,
          status: "manifested",
        },
        $push: {
          trackingHistory: {
            event: "Manifest Created",
            status: "Manifest Created",
            location: "",
            note: "",
            remark: "",
            timestamp: trackingTimestamp,
            createdAt: trackingTimestamp.toISOString(),
          },
        },
      },
    );

    if (assignment.modifiedCount !== bookings.length) {
      await rollbackBookings();
      await Promise.all([
        LoadingSheet.deleteOne({ _id: sheetId }),
        Manifest.deleteOne({ _id: manifestId }),
      ]);
      return NextResponse.json(
        { error: "One or more LRs were assigned elsewhere. Refresh and try again." },
        { status: 409 },
      );
    }
  } catch (error) {
    await rollbackBookings();
    await Promise.all([
      LoadingSheet.deleteOne({ _id: sheetId }),
      Manifest.deleteOne({ _id: manifestId }),
    ]);
    if (error?.code === 11000) {
      return NextResponse.json({ error: "Manifest number already exists" }, { status: 409 });
    }
    throw error;
  }

  return NextResponse.json(
    {
      sheet: serializeLoadingSheet(sheet.toObject()),
      manifest: serializeManifest(manifest.toObject()),
    },
    { status: 201 },
  );
}
