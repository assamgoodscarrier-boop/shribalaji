import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { dbConnect } from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const STATUSES = new Set(["new", "contacted", "closed"]);
const TYPES = new Set(["contact", "rate_request"]);

function serializeEnquiry(doc) {
  if (!doc) return null;
  const row = typeof doc.toObject === "function" ? doc.toObject() : doc;
  return {
    id: String(row._id),
    name: row.name || "",
    email: row.email || "",
    phone: row.phone || "",
    subject: row.subject || "",
    message: row.message || "",
    type: row.type || "contact",
    adminNote: row.adminNote || "",
    status: row.status || "new",
    createdAt: row.createdAt || row.created_at || null,
  };
}

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") return null;
  return session;
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid JSON body" }, { status: 400 });
  }

  const name = String(body?.name || "").trim();
  const email = String(body?.email || "").trim().toLowerCase();
  const phone = String(body?.phone || "").trim();
  const subject = String(body?.subject || "").trim();
  const message = String(body?.message || "").trim();
  const type = TYPES.has(body?.type) ? body.type : "contact";

  if (!name || !email || !phone || !subject || !message) {
    return NextResponse.json({ success: false, message: "All fields are required." }, { status: 400 });
  }
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ success: false, message: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json(
      { success: false, message: "Please add a little more detail (at least 10 characters)." },
      { status: 400 },
    );
  }

  try {
    await dbConnect();
    const enquiry = await Enquiry.create({ name, email, phone, subject, message, type });
    return NextResponse.json(
      {
        success: true,
        message: "Thank you. Your enquiry has been received and our team will contact you.",
        data: serializeEnquiry(enquiry),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[enquiries] create failed", error);
    return NextResponse.json(
      { success: false, message: "Unable to save your enquiry. Please try again or call the team." },
      { status: 500 },
    );
  }
}

export async function GET(req) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const type = String(searchParams.get("type") || "").trim();
    const status = String(searchParams.get("status") || "").trim();
    const q = String(searchParams.get("q") || "").trim();

    const query = {};
    if (TYPES.has(type)) query.type = type;
    if (STATUSES.has(status)) query.status = status;
    if (q) {
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      query.$or = [
        { name: regex },
        { phone: regex },
        { email: regex },
        { subject: regex },
        { message: regex },
      ];
    }

    const enquiries = await Enquiry.find(query)
      .sort({ createdAt: -1 })
      .limit(500)
      .lean();
    return NextResponse.json({ success: true, enquiries: enquiries.map(serializeEnquiry) });
  } catch (error) {
    console.error("[enquiries] list failed", error);
    return NextResponse.json({ success: false, message: "Unable to load enquiries" }, { status: 500 });
  }
}
