import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { dbConnect } from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUSES = new Set(["new", "contacted", "closed"]);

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

export async function PATCH(_req, { params }) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  let body;
  try {
    body = await _req.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid JSON body" }, { status: 400 });
  }

  try {
    await dbConnect();
    const enquiry = await Enquiry.findById(id);
    if (!enquiry) {
      return NextResponse.json({ success: false, message: "Enquiry not found" }, { status: 404 });
    }

    if (body.status !== undefined) {
      if (!STATUSES.has(body.status)) {
        return NextResponse.json(
          { success: false, message: 'Status must be "new", "contacted", or "closed".' },
          { status: 400 },
        );
      }
      enquiry.status = body.status;
    }

    if (body.adminNote !== undefined) {
      enquiry.adminNote = String(body.adminNote || "").trim();
    }

    await enquiry.save();
    return NextResponse.json({ success: true, enquiry: serializeEnquiry(enquiry) });
  } catch (error) {
    console.error("[enquiries] update failed", error);
    return NextResponse.json({ success: false, message: "Unable to update enquiry" }, { status: 500 });
  }
}

export async function DELETE(_req, { params }) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    await dbConnect();
    const enquiry = await Enquiry.findById(id);
    if (!enquiry) {
      return NextResponse.json({ success: false, message: "Enquiry not found" }, { status: 404 });
    }
    await enquiry.deleteOne();
    return NextResponse.json({ success: true, message: "Enquiry deleted" });
  } catch (error) {
    console.error("[enquiries] delete failed", error);
    return NextResponse.json({ success: false, message: "Unable to delete enquiry" }, { status: 500 });
  }
}
