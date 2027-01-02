import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { dbConnect } from "@/lib/mongodb";
import { findGodownDetails } from "@/lib/godownDirectory";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const pincode = searchParams.get("pincode") || "";
  const destination = searchParams.get("destination") || "";
  if (!pincode.trim() && !destination.trim()) {
    return NextResponse.json({ error: "Pincode or destination is required." }, { status: 400 });
  }

  await dbConnect();
  const record = await findGodownDetails({ pincode, destination });
  return NextResponse.json({
    godown: record
      ? {
        pincode: record.pincode || "",
        destination: record.destination || "",
        godownAddress: record.godownAddress || "",
        godownMobile: record.godownMobile || "",
      }
      : null,
  });
}
