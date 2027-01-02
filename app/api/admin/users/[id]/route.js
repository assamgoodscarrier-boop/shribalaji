import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { auth } from "@/auth";
import { dbConnect } from "@/lib/mongodb";
import User from "@/models/User";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function serializeUser(doc) {
  if (!doc) return null;
  const row = typeof doc.toObject === "function" ? doc.toObject() : doc;
  return {
    id: String(row._id),
    name: row.name || "",
    email: row.email || "",
    role: row.role || "",
    companyName: row.companyName || "",
    gstNumber: row.gstNumber || "",
    phone: row.phone || "",
    address: row.address || "",
    isActive: row.isActive !== false,
    status: row.status || "active",
    failedLoginCount: row.failedLoginCount ?? 0,
    lastLoginAt: row.lastLoginAt || null,
    createdAt: row.createdAt || null,
    updatedAt: row.updatedAt || null,
  };
}

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) return { session: null, forbidden: false };
  if (session.user.role !== "admin") return { session: null, forbidden: true };
  return { session, forbidden: false };
}

export async function GET(_req, { params }) {
  const { session, forbidden } = await requireAdmin();
  if (forbidden) return NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await dbConnect();
  const user = await User.findById(id).select("-passwordHash").lean();
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  return NextResponse.json({ user: serializeUser(user) });
}

export async function PATCH(_req, { params }) {
  const { session, forbidden } = await requireAdmin();
  if (forbidden) return NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  let body;
  try { body = await _req.json(); } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  await dbConnect();
  const user = await User.findById(id);
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const update = {};
  if (body.name !== undefined) update.name = String(body.name).trim();
  if (body.email !== undefined) {
    const clean = String(body.email).trim().toLowerCase();
    const existing = await User.findOne({ email: clean, _id: { $ne: id } });
    if (existing) return NextResponse.json({ error: "Email already in use" }, { status: 409 });
    update.email = clean;
  }
  if (body.role !== undefined) {
    if (!["admin", "customer"].includes(body.role)) {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 });
    }
    update.role = body.role;
  }
  if (body.status !== undefined) {
    if (!["active", "inactive", "suspended", "pending_approval"].includes(body.status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    update.status = body.status;
  }
  if (body.isActive !== undefined) {
    if (typeof body.isActive !== "boolean") {
      return NextResponse.json({ error: "isActive must be a boolean" }, { status: 400 });
    }
    update.isActive = body.isActive;
  }
  if (body.companyName !== undefined) update.companyName = String(body.companyName).trim();
  if (body.gstNumber !== undefined) update.gstNumber = String(body.gstNumber).trim().toUpperCase();
  if (body.phone !== undefined) update.phone = String(body.phone).trim();
  if (body.address !== undefined) update.address = String(body.address).trim();
  if (body.password) {
    if (String(body.password).length < 6) return NextResponse.json({ error: "Password too short" }, { status: 400 });
    update.passwordHash = await bcrypt.hash(String(body.password), 10);
  }

  Object.assign(user, update);
  await user.save();
  return NextResponse.json({ user: serializeUser(user.toObject()), message: "User updated" });
}

export async function DELETE(_req, { params }) {
  const { session, forbidden } = await requireAdmin();
  if (forbidden) return NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  if (session.user.id === id) return NextResponse.json({ error: "Cannot delete own account" }, { status: 400 });
  await dbConnect();
  const user = await User.findById(id);
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  if (user.role === "admin") {
    const adminCount = await User.countDocuments({ role: "admin" });
    if (adminCount <= 1) return NextResponse.json({ error: "Cannot delete last admin" }, { status: 400 });
  }
  await User.deleteOne({ _id: id });
  return NextResponse.json({ success: true, message: "User deleted" });
}
