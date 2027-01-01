import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  return NextResponse.json(
    { success: false, message: "Contact Admin to reset password" },
    { status: 410 },
  );
}
