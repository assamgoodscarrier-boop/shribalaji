"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import AppLayout from "@/components/layout/AppLayout";

const NAVY = "#0B1F3A";
const ORANGE = "#DC2626";

const money = (value) => `₹${Number(value || 0).toFixed(2)}`;

function formatDate(value) {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  } catch {
    return String(value);
  }
}

export default function ManifestDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const manifestKey = decodeURIComponent(params?.id || "");

  const [manifest, setManifest] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/manifests/${encodeURIComponent(manifestKey)}`);
      const data = await res.json();
      if (!res.ok) {
        setManifest(null);
        setBookings([]);
        return;
      }
      setManifest(data.manifest);
      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
    } catch {
      setManifest(null);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, [manifestKey]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    document.documentElement.classList.add("printing-manifest");
    return () => document.documentElement.classList.remove("printing-manifest");
  }, []);

  useEffect(() => {
    if (searchParams.get("print") === "1" && manifest && !loading) {
      const timer = window.setTimeout(() => window.print(), 400);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [searchParams, manifest, loading]);

  if (loading) {
    return (
      <AppLayout>
        <main className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">Loading manifest…</main>
      </AppLayout>
    );
  }

  if (!manifest) {
    return (
      <AppLayout>
        <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <h1 className="text-xl font-bold" style={{ color: NAVY }}>Manifest not found</h1>
            <Link href="/manifests" className="mt-4 inline-flex rounded-lg px-4 py-2 text-sm font-semibold text-white" style={{ backgroundColor: ORANGE }}>
              Back to Manifests
            </Link>
          </div>
        </main>
      </AppLayout>
    );
  }

  const totals = bookings.reduce(
    (total, booking) => ({
      packages: total.packages + (Number(booking.goods?.packages) || 0),
      weight: total.weight + (Number(booking.goods?.chargedWeight || booking.goods?.actualWeight) || 0),
      freight: total.freight + (
        Number(booking.charges?.freight ?? booking.baseFreight ?? booking.grandTotal) || 0
      ),
      amount: total.amount + (Number(booking.grandTotal) || 0),
    }),
    { packages: 0, weight: 0, freight: 0, amount: 0 },
  );

  return (
    <AppLayout>
      <main className="manifest-screen min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
        <div id="manifest-print-root" className="manifest-print-root mx-auto max-w-6xl">
          <header className="manifest-print-header lr-h-company hidden" aria-label="Shri Balaji Transport">
            <div className="lr-h-logo">
              <img src="/brand/sbt-logo.png" alt="Shri Balaji Transport logo" className="lr-logo-img" />
            </div>
            <div className="lr-h-brand-text">
              <strong className="lr-company-name">
                <span className="lr-company-name-shri">SHRI</span>
                <span className="lr-company-name-main">BALAJI</span>
              </strong>
              <span className="lr-company-transport">
                <span className="lr-company-transport-rule" aria-hidden="true" />
                TRANSPORT
                <span className="lr-company-transport-rule" aria-hidden="true" />
              </span>
              <span className="lr-tagline">BALAJI CHOICE • RIGHT CHOICE</span>
            </div>
            <div className="lr-h-details">
              <p>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span>
                  <b>Head Office:</b> PLOT NO. 89/90, PHASE 1 INDUSTRIAL AREA
                  <br />PANCHKULA, HARYANA 134113
                </span>
              </p>
              <p>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7.1 10.4a16 16 0 0 0 6 6l1.9-1.9a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 2.2 2.5Z" />
                </svg>
                <span><b>Ph.:</b> 9056762686</span>
              </p>
              <p>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M7 10h4M7 14h10M15 10h2" />
                </svg>
                <span><b>Transporter ID:</b> 06UDEPA4946P1Z0</span>
              </p>
            </div>
          </header>
          <div className="no-print mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Link href="/manifests" className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                Manifests / Details
              </Link>
              <h1 className="mt-2 text-3xl font-bold" style={{ color: NAVY }}>{manifest.manifestNumber}</h1>
              <p className="mt-1 text-sm text-slate-500">
                {manifest.fromBranch || "—"} → {manifest.toBranch || "—"} · {manifest.status || "Draft"}
              </p>
            </div>
            <div className="flex gap-2">
              <Link href="/manifests" className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                Back
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-white"
                style={{ backgroundColor: ORANGE }}
              >
                Print / Save PDF
              </button>
            </div>
          </div>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm print:border-0 print:shadow-none">
            <header className="manifest-information border-b border-slate-200 pb-4">
              <div className="manifest-info-layout grid grid-cols-1 items-start gap-4 md:grid-cols-[minmax(0,1fr)_240px]">
                <div className="manifest-info-details">
                  <h2 className="text-2xl font-bold" style={{ color: NAVY }}>
                    MANIFEST #{manifest.manifestNumber}
                  </h2>
                  <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
                    <p><span className="font-semibold text-slate-700">Date:</span> {formatDate(manifest.date)}</p>
                    <p><span className="font-semibold text-slate-700">Truck:</span> {manifest.truckNumber || "—"}</p>
                    <p><span className="font-semibold text-slate-700">Driver:</span> {manifest.driverName || "—"} {manifest.driverMobile ? `(${manifest.driverMobile})` : ""}</p>
                    <p><span className="font-semibold text-slate-700">From:</span> {manifest.fromBranch || "—"}</p>
                    <p><span className="font-semibold text-slate-700">To:</span> {manifest.toBranch || "—"}</p>
                    {manifest.transporterName ? (
                      <p><span className="font-semibold text-slate-700">Transporter:</span> {manifest.transporterName}</p>
                    ) : null}
                  </div>
                  {manifest.notes ? (
                    <p className="mt-3 text-sm text-slate-600"><span className="font-semibold">Notes:</span> {manifest.notes}</p>
                  ) : null}
                </div>

                <aside className="manifest-summary-box rounded-lg border-2 border-[#0B1F3A] bg-slate-50 p-3">
                  <div className="manifest-summary-highlight">
                    <span className="manifest-summary-label">Total Boxes / Packages</span>
                    <strong className="manifest-summary-packages">{totals.packages}</strong>
                  </div>
                  <dl className="manifest-summary-metrics">
                    <div><dt>Total LRs</dt><dd>{bookings.length}</dd></div>
                    <div><dt>Total Weight</dt><dd>{Number(totals.weight).toFixed(2)} kg</dd></div>
                    <div><dt>Total Freight</dt><dd>{money(totals.freight)}</dd></div>
                  </dl>
                </aside>
              </div>
            </header>

            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 text-left text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">
                    {["SR", "LR No", "Consignor", "Destination", "Packages", "Weight", "Freight", "Total"].map((heading) => (
                      <th key={heading} className="border border-slate-200 px-3 py-2">{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking, index) => (
                    <tr key={booking.lrNumber}>
                      <td className="border border-slate-200 px-3 py-2">{index + 1}</td>
                      <td className="border border-slate-200 px-3 py-2 font-semibold" style={{ color: NAVY }}>{booking.lrNumber}</td>
                      <td className="border border-slate-200 px-3 py-2">{booking.consignor?.name || "—"}</td>
                      <td className="border border-slate-200 px-3 py-2">{booking.route?.toStation || booking.route?.deliveryBranch || booking.consignee?.city || booking.route?.deliveryAt || "—"}</td>
                      <td className="border border-slate-200 px-3 py-2 text-right">{booking.goods?.packages || 0}</td>
                      <td className="border border-slate-200 px-3 py-2 text-right">
                        {Number(booking.goods?.chargedWeight || booking.goods?.actualWeight || 0).toFixed(2)} kg
                      </td>
                      <td className="border border-slate-200 px-3 py-2 text-right">
                        {money(booking.charges?.freight ?? booking.baseFreight ?? booking.grandTotal)}
                      </td>
                      <td className="border border-slate-200 px-3 py-2 text-right">{money(booking.grandTotal)}</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-semibold">
                    <td className="border border-slate-200 px-3 py-2" colSpan={4}>Totals</td>
                    <td className="border border-slate-200 px-3 py-2 text-right">{totals.packages}</td>
                    <td className="border border-slate-200 px-3 py-2 text-right">{Number(totals.weight).toFixed(2)} kg</td>
                    <td className="border border-slate-200 px-3 py-2 text-right">{money(totals.freight)}</td>
                    <td className="border border-slate-200 px-3 py-2 text-right">{money(totals.amount)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {["Dispatcher", "Driver", "Receiver"].map((role) => (
                <div key={role}>
                  <div className="h-16 border-b border-slate-400" />
                  <p className="mt-2 text-center text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">{role} Signature</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </main>
    </AppLayout>
  );
}
