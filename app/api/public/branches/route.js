import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import Branch from "@/models/Branch";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await dbConnect();
    const branches = await Branch.find({ status: "active" })
      .select("code name city state address manager mobile email")
      .sort({ city: 1, name: 1 })
      .lean();
    return NextResponse.json({ success: true, branches });
  } catch (error) {
    console.error("[public/branches]", error);
    return NextResponse.json(
      { success: false, message: "Unable to load branches" },
      { status: 500 },
    );
  }
}
