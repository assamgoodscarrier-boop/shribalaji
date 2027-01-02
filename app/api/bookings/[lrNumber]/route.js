import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { dbConnect } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import {
  serializeBooking,
  stripLegacyBookingFields,
} from "@/lib/serializeBooking";
import { learnBookingRate } from "@/lib/learnBookingRate";
import { learnGodownDetails } from "@/lib/godownDirectory";
import { isAdmin } from "@/lib/apiAuth";

export const dynamic = "force-dynamic";

function decodeLr(lrNumber) {
  return decodeURIComponent(lrNumber || "");
}

// GET /api/bookings/:lrNumber
export async function GET(_req, { params }) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { lrNumber } = await params;
  await dbConnect();

  const booking = await Booking.findOne({ lrNumber: decodeLr(lrNumber) }).lean();
  if (!booking) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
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

  return NextResponse.json({ booking: serializeBooking(booking) });
}

// PUT /api/bookings/:lrNumber
export async function PUT(req, { params }) {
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

  const { lrNumber } = await params;
  const key = decodeLr(lrNumber);
  const body = await req.json();

  await dbConnect();

  const {
    _id,
    lrNumber: _ignoredLr,
    createdBy: _ignoredCreatedBy,
    ...updates
  } = body;

  const booking = await Booking.findOneAndUpdate(
    { lrNumber: key },
    { $set: stripLegacyBookingFields(updates) },
    { new: true, runValidators: true },
  ).lean();

  if (!booking) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }

  return NextResponse.json({ booking: serializeBooking(booking) });
}

// DELETE /api/bookings/:lrNumber
export async function DELETE(_req, { params }) {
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

  const { lrNumber } = await params;
  await dbConnect();

  const deleted = await Booking.findOneAndDelete({ lrNumber: decodeLr(lrNumber) }).lean();
  if (!deleted) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    message: "Booking deleted",
    booking: serializeBooking(deleted),
  });
}
