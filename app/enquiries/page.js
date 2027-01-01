"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  Inbox,
  Mail,
  Phone,
  Search,
  Trash2,
  X,
} from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

const STATUS_LABELS = {
  new: "New",
  contacted: "Contacted",
  closed: "Closed",
};

const STATUS_CLASSES = {
  new: "bg-blue-50 text-blue-700 ring-blue-200",
  contacted: "bg-amber-50 text-amber-800 ring-amber-200",
  closed: "bg-slate-100 text-slate-600 ring-slate-200",
};

const TYPE_LABELS = {
  contact: "Contact",
  rate_request: "Rate request",
};

const inputClass =
  "h-[42px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#DC2626] focus:ring-2 focus:ring-red-100";

const formatDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

export default function EnquiriesPage() {
  const { data: session, status: sessionStatus } = useSession();
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [actionId, setActionId] = useState("");
  const [toast, setToast] = useState("");

  const showToast = useCallback((message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (type) params.set("type", type);
      if (status) params.set("status", status);
      if (q.trim()) params.set("q", q.trim());
      const res = await fetch(`/api/enquiries?${params.toString()}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load enquiries");
      setEnquiries(data.enquiries || []);
    } catch (err) {
      setError(err.message || "Failed to load enquiries");
      setEnquiries([]);
    } finally {
      setLoading(false);
    }
  }, [type, status, q]);

  useEffect(() => {
    const timer = window.setTimeout(() => load(), 300);
    return () => window.clearTimeout(timer);
  }, [load]);

  const openDetails = (enquiry) => {
    setSelected(enquiry);
    setNote(enquiry.adminNote || "");
  };

  const updateStatus = async (id, nextStatus) => {
    setActionId(id);
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");
      showToast("Status updated");
      await load();
    } catch (err) {
      showToast(err.message || "Update failed", "error");
    } finally {
      setActionId("");
    }
  };

  const saveDetails = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/enquiries/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: selected.status, adminNote: note }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");
      setSelected(null);
      showToast("Enquiry updated");
      await load();
    } catch (err) {
      showToast(err.message || "Update failed", "error");
    } finally {
      setSaving(false);
    }
  };

  const deleteEnquiry = async (enquiry) => {
    if (!window.confirm(`Delete enquiry from ${enquiry.name}? This cannot be undone.`)) return;
    setActionId(enquiry.id);
    try {
      const res = await fetch(`/api/enquiries/${enquiry.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Delete failed");
      setSelected(null);
      showToast("Enquiry deleted");
      await load();
    } catch (err) {
      showToast(err.message || "Delete failed", "error");
    } finally {
      setActionId("");
    }
  };

  const filtered = useMemo(() => enquiries, [enquiries]);

  if (sessionStatus === "loading") {
    return (
      <AppLayout>
        <main className="p-6">
          <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200" />
          <div className="mt-6 h-72 animate-pulse rounded-2xl bg-slate-200" />
        </main>
      </AppLayout>
    );
  }

  if (session?.user?.role !== "admin") {
    return (
      <AppLayout>
        <main className="flex min-h-[60vh] items-center justify-center px-6">
          <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <h1 className="text-2xl font-black text-[#0B1F3A]">Access denied</h1>
            <p className="mt-3 text-sm text-slate-600">Only admins can manage enquiries.</p>
            <Link href="/dashboard" className="mt-5 inline-flex rounded-lg bg-[#0B1F3A] px-5 py-3 text-sm font-bold text-white">
              Back to dashboard
            </Link>
          </div>
        </main>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl">
          {toast && (
            <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
              {toast}
            </div>
          )}

          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: "#DC2626" }}>
                Inbox
              </p>
              <h1 className="mt-1 text-3xl font-black text-[#0B1F3A]">Enquiries</h1>
              <p className="mt-1 text-sm text-slate-500">
                Manage contact and rate request submissions from the public website.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-[42px] items-center justify-center rounded-xl bg-[#DC2626] px-5 text-sm font-bold text-white"
            >
              Open contact form
            </Link>
          </div>

          <div className="mb-5 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_1fr_1fr_auto]">
            <label className="text-xs font-semibold text-slate-600">
              Search
              <span className="relative block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={q}
                  onChange={(event) => setQ(event.target.value)}
                  placeholder="Name, phone, email"
                  className={`${inputClass} pl-9`}
                />
              </span>
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Type
              <select value={type} onChange={(event) => setType(event.target.value)} className={inputClass}>
                <option value="">All types</option>
                <option value="contact">Contact</option>
                <option value="rate_request">Rate request</option>
              </select>
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Status
              <select value={status} onChange={(event) => setStatus(event.target.value)} className={inputClass}>
                <option value="">All statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="closed">Closed</option>
              </select>
            </label>
            <button
              type="button"
              onClick={load}
              disabled={loading}
              className="h-[42px] rounded-xl bg-[#0B1F3A] px-5 text-sm font-bold text-white disabled:opacity-60"
            >
              {loading ? "Loading..." : "Apply filters"}
            </button>
          </div>

          {loading ? (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="h-12 animate-pulse bg-slate-100" />
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="h-16 animate-pulse border-t border-slate-100 bg-slate-50/50" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
              <h2 className="text-lg font-bold text-red-800">Unable to load enquiries</h2>
              <p className="mt-2 text-sm text-red-700">{error}</p>
              <button
                type="button"
                onClick={load}
                className="mt-4 rounded-lg bg-red-700 px-5 py-3 text-sm font-bold text-white"
              >
                Try again
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <Inbox className="mx-auto h-10 w-10 text-slate-300" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-bold text-[#0B1F3A]">No enquiries found</h2>
              <p className="mt-2 text-sm text-slate-500">
                Adjust the filters or wait for new submissions from the contact form.
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-100">
                  <thead className="bg-slate-50">
                    <tr>
                      {["Date", "Type", "Name", "Phone", "Email", "Subject", "Message", "Status", "Actions"].map((heading) => (
                        <th
                          key={heading}
                          className="whitespace-nowrap px-4 py-3 text-left text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500"
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filtered.map((enquiry) => (
                      <tr key={enquiry.id} className="align-top hover:bg-slate-50/70">
                        <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-500">{formatDate(enquiry.createdAt)}</td>
                        <td className="whitespace-nowrap px-4 py-4">
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                            {TYPE_LABELS[enquiry.type] || "Contact"}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm font-bold text-[#0B1F3A]">{enquiry.name}</td>
                        <td className="whitespace-nowrap px-4 py-4">
                          <a href={`tel:${enquiry.phone}`} className="text-sm text-slate-600 hover:text-[#DC2626]">
                            {enquiry.phone}
                          </a>
                        </td>
                        <td className="max-w-[220px] truncate px-4 py-4 text-sm text-slate-600">
                          <a href={`mailto:${enquiry.email}`} className="hover:text-[#DC2626]">{enquiry.email}</a>
                        </td>
                        <td className="max-w-[220px] truncate px-4 py-4 text-sm text-slate-700">{enquiry.subject}</td>
                        <td className="max-w-[320px] px-4 py-4 text-sm leading-6 text-slate-600">
                          <p className="line-clamp-3">{enquiry.message}</p>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4">
                          <select
                            value={enquiry.status}
                            disabled={actionId === enquiry.id}
                            onChange={(event) => updateStatus(enquiry.id, event.target.value)}
                            className={`rounded-full border px-3 py-1.5 text-xs font-semibold outline-none ring-1 ${STATUS_CLASSES[enquiry.status] || "bg-slate-100 text-slate-700"}`}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openDetails(enquiry)}
                              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-[#0B1F3A] hover:bg-slate-50"
                            >
                              View
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteEnquiry(enquiry)}
                              disabled={actionId === enquiry.id}
                              className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100 disabled:opacity-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelected(null)} aria-hidden="true" />
          <div role="dialog" aria-modal="true" aria-labelledby="enquiry-modal-title" className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">Enquiry details</p>
                <h2 id="enquiry-modal-title" className="mt-1 text-2xl font-black text-[#0B1F3A]">
                  {selected.name}
                </h2>
                <p className="mt-1 text-sm text-slate-500">{formatDate(selected.createdAt)}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
                aria-label="Close details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Type</p>
                <p className="mt-1 text-sm font-semibold">{TYPE_LABELS[selected.type] || "Contact"}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Status</p>
                <p className="mt-1 text-sm font-semibold">{STATUS_LABELS[selected.status] || selected.status}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone</p>
                <a href={`tel:${selected.phone}`} className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#DC2626]">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {selected.phone}
                </a>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Email</p>
                <a href={`mailto:${selected.email}`} className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#DC2626]">
                  <Mail className="h-4 w-4" aria-hidden="true" /> {selected.email}
                </a>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Subject</p>
              <p className="mt-1 text-sm font-bold text-[#0B1F3A]">{selected.subject}</p>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Message</p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-700">{selected.message}</p>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_220px]">
              <label className="text-xs font-semibold text-slate-600">
                Admin note
                <textarea
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  rows={3}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm outline-none focus:border-[#DC2626] focus:ring-2 focus:ring-red-100"
                />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Status
                <select
                  value={selected.status}
                  onChange={(event) => setSelected((current) => current ? { ...current, status: event.target.value } : current)}
                  className={`mt-1.5 ${inputClass}`}
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="closed">Closed</option>
                </select>
              </label>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700"
              >
                Close
              </button>
              <button
                type="button"
                onClick={saveDetails}
                disabled={saving}
                className="rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-bold text-white disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save details"}
              </button>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => deleteEnquiry(selected)}
                className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-700 hover:bg-red-100"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete enquiry
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
