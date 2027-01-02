import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import Booking from "@/models/Booking";

export const dynamic = "force-dynamic";

export async function GET(_request, { params }) {
  try {
    const { lrNumber: rawLrNumber } = await params;
    const lrNumber = String(rawLrNumber || "").trim();

    if (!lrNumber) {
      return NextResponse.json(
        { error: "LR number is required." },
        { status: 400 },
      );
    }

    if (lrNumber.length > 100) {
      return NextResponse.json(
        { error: "LR number is invalid." },
        { status: 400 },
      );
    }

    await dbConnect();
    const booking = await Booking.findOne({ lrNumber })
      .select("lrNumber status route goods.packages goods.actualWeight goods.chargedWeight trackingHistory createdAt")
      .lean();

    if (!booking) {
      return NextResponse.json(
        { error: "LR number not found, please check and try again." },
        { status: 404, headers: { "Cache-Control": "no-store" } },
      );
    }

    const route = booking.route || {};
    const goods = booking.goods || {};
    const timeline = (Array.isArray(booking.trackingHistory) ? booking.trackingHistory : [])
      .map((entry) => ({
        event: entry.event || entry.status || "Status Update",
        location: entry.location || entry.branch || "",
        timestamp: entry.timestamp || entry.createdAt || booking.createdAt,
        note: entry.note || entry.remark || "",
      }))
      .filter((entry) => entry.timestamp)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

    if (timeline.length === 0) {
      timeline.push({
        event: booking.status || "Booked",
        location: route.bookingBranch || "",
        timestamp: booking.createdAt,
        note: "Booking confirmed.",
      });
    }

    const latestEvent = timeline[timeline.length - 1];
    const status = ["Delivered", "Out for Delivery", "In Transit"].includes(booking.status)
      ? booking.status
      : latestEvent.event || booking.status || "Booked";

    return NextResponse.json(
      {
        lrNumber: booking.lrNumber,
        status,
        origin: route.fromStation || route.bookingBranch || "",
        destination: route.toStation || route.deliveryBranch || route.deliveryAt || "",
        packages: Number(goods.packages) || 0,
        weight: Number(goods.chargedWeight || goods.actualWeight) || 0,
        timeline,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[track] Unable to retrieve tracking details:", error);
    return NextResponse.json(
      { error: "Unable to retrieve tracking details. Please try again." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
