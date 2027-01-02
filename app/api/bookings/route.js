import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { dbConnect } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import { getNextLrNumber } from "@/lib/lrCounter";
import {
  serializeBooking,
  stripLegacyBookingFields,
} from "@/lib/serializeBooking";
import { upsertParty } from "@/lib/partyService";
import { learnBookingRate } from "@/lib/learnBookingRate";
import { learnGodownDetails } from "@/lib/godownDirectory";
import { isAdmin } from "@/lib/apiAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/bookings - list bookings
export async function GET(req) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();
  const { searchParams } = new URL(req.url);
  const branchId = searchParams.get("branchId");
  const status = searchParams.get("status");
  const availableForLoading = searchParams.get("availableForLoading") === "1";
  const notInManifest = searchParams.get("notInManifest") === "1" || searchParams.get("notInManifest") === "true";
  const notOnLoadingSheet = searchParams.get("notOnLoadingSheet") === "1" || searchParams.get("notOnLoadingSheet") === "true";
  const limit = parseInt(searchParams.get("limit") || "100", 10);

  const query = {};
  const filters = [];
  if (branchId) query.bookingBranchId = branchId;
  if (status) query.status = status;
  if (notInManifest) {
    filters.push({ $or: [{ manifestId: null }, { manifestId: { $exists: false } }] });
  }
  if (notOnLoadingSheet) {
    filters.push({ $or: [{ loadingSheetId: null }, { loadingSheetId: { $exists: false } }] });
  }
  if (availableForLoading) {
    filters.push({ status: { $regex: /^(booked|pending)$/i } });
    filters.push({ $or: [{ manifestId: null }, { manifestId: { $exists: false } }] });
    filters.push({ $or: [{ loadingSheetId: null }, { loadingSheetId: { $exists: false } }] });
  }
  if (filters.length) query.$and = filters;

  let bookingsQuery = Booking.find(query)
    .select("lrNumber date time status paymentType deliveryType grandTotal consignor consignee route goods charges manifestId loadingSheetId createdAt")
    .sort({ createdAt: -1 });
  if (!availableForLoading) bookingsQuery = bookingsQuery.limit(limit);
  const bookings = await bookingsQuery.lean();

  return NextResponse.json({
    bookings: bookings.map(serializeBooking),
  });
}

// POST /api/bookings - create booking
export async function POST(req) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isAdmin(session)) {
    return NextResponse.json(
      { success: false, message: "Forbidden" },
      { status: 403 },
    );
  }

  const body = await req.json();
  await dbConnect();

  const requestedLr = String(body?.lrNumber || "").trim();
  const lrMode = String(body?.lrMode || "automatic").toLowerCase().trim();
  if (!["automatic", "manual"].includes(lrMode)) {
    return NextResponse.json({ error: "Invalid LR mode." }, { status: 400 });
  }

  let lrNumber;
  if (lrMode === "manual") {
    if (!requestedLr) {
      return NextResponse.json({ error: "Please enter an LR number." }, { status: 400 });
    }

    const existing = await Booking.findOne({ lrNumber: requestedLr }).lean();
    if (existing) {
      return NextResponse.json(
        { error: "This LR number already exists. Please enter a unique LR number." },
        { status: 409 },
      );
    }
    lrNumber = requestedLr;
  } else {
    lrNumber = await getNextLrNumber();
  }

  const {
    _id,
    lrNumber: _ignoredLr,
    lrMode: _ignoredLrMode,
    createdBy: _ignoredCreatedBy,
    trackingHistory: _ignoredTracking,
    ...rest
  } = body;

  let booking;
  try {
    booking = await Booking.create({
      ...stripLegacyBookingFields(rest),
      lrNumber,
      createdBy: session.user.id,
      status: body.status || "Booked",
      trackingHistory: [
        {
          status: "Booked",
          timestamp: new Date(),
          branch: body.route?.bookingBranch || body.bookingBranch || "Origin",
          note: "Booking created",
        },
      ],
    });
  } catch (error) {
    if (
      error?.code === 11000 &&
      (error.keyPattern?.lrNumber || error.keyValue?.lrNumber !== undefined)
    ) {
      return NextResponse.json(
        { error: "This LR number already exists. Please enter a unique LR number." },
        { status: 409 },
      );
    }
    throw error;
  }

  if (body.consignor?.name) {
    await upsertParty(body.consignor, "consignor", session.user.id);
  }
  if (body.consignee?.name) {
    await upsertParty(body.consignee, "consignee", session.user.id);
  }

  try {
    await learnBookingRate(body, session.user.id);
  } catch (error) {
    console.warn("[booking-rate-learning] Could not learn rate from booking.", error);
  }
  try {
    await learnGodownDetails(body);
  } catch (error) {
    console.warn("[booking-godown-learning] Could not save godown details from booking.", error);
  }

  return NextResponse.json(
    { booking: serializeBooking(booking.toObject()) },
    { status: 201 },
  );
}
