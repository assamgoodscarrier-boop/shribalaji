import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function createMockTracking(lrNumber) {
  const now = Date.now();
  const events = [
    {
      event: "Booking Confirmed",
      location: "Panchkula",
      timestamp: new Date(now - 30 * 60 * 60 * 1000).toISOString(),
      note: "Shipment details received and LR generated.",
    },
    {
      event: "Dispatched from Panchkula",
      location: "Panchkula Transport Hub",
      timestamp: new Date(now - 22 * 60 * 60 * 1000).toISOString(),
      note: "Shipment loaded and dispatched to the next hub.",
    },
    {
      event: "Reached Delhi Hub",
      location: "Delhi Logistics Hub",
      timestamp: new Date(now - 8 * 60 * 60 * 1000).toISOString(),
      note: "Shipment received at the transit hub and is moving onward.",
    },
  ];

  return {
    lrNumber,
    status: "In Transit",
    origin: "Panchkula",
    destination: "Delhi",
    timeline: events,
  };
}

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

    return NextResponse.json(createMockTracking(lrNumber), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[track] Unable to create tracking response:", error);
    return NextResponse.json(
      { error: "Unable to retrieve tracking details. Please try again." },
      { status: 500 },
    );
  }
}
