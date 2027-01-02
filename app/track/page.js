"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  MapPin,
  Package,
  PackageCheck,
  PackageSearch,
  Truck,
} from "lucide-react";
import PublicPageLayout from "@/components/layout/PublicPageLayout";
import Reveal from "@/components/public/Reveal";

function formatEventDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function TrackPageContent() {
  const searchParams = useSearchParams();
  const queryLr = searchParams.get("lr") || "";
  const [lrNumber, setLrNumber] = useState("");
  const [shipment, setShipment] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);

  const searchTracking = useCallback(async (value) => {
    const lr = value.trim();
    if (!lr) {
      setError("Enter your LR number to track your shipment.");
      setShipment(null);
      return;
    }

    const currentRequest = ++requestId.current;
    setLoading(true);
    setError("");
    setShipment(null);

    try {
      const response = await fetch(`/api/track/${encodeURIComponent(lr)}`, {
        cache: "no-store",
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "LR number not found, please check and try again.");
      }

      if (currentRequest === requestId.current) setShipment(result);
    } catch (requestError) {
      if (currentRequest === requestId.current) {
        setError(requestError.message || "Unable to fetch tracking details. Please try again.");
      }
    } finally {
      if (currentRequest === requestId.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const lr = queryLr.trim();
    if (!lr) return;
    setLrNumber(lr);
    void searchTracking(lr);
  }, [queryLr, searchTracking]);

  function handleTrack(event) {
    event.preventDefault();
    void searchTracking(lrNumber);
  }

  const timeline = Array.isArray(shipment?.timeline) ? shipment.timeline : [];
  const currentIndex = timeline.length - 1;
  const progress = currentIndex > 0 ? (currentIndex / (timeline.length - 1)) * 100 : 0;
  const trackInset = timeline.length > 1 ? 50 / timeline.length : 50;
  const lastUpdate = timeline[currentIndex]?.timestamp;

  const statusIcon =
    shipment?.status === "Delivered"
      ? PackageCheck
      : shipment?.status === "In Transit"
        ? Truck
        : Clock3;
  const StatusIcon = statusIcon;

  return (
    <PublicPageLayout>
      <section className="relative overflow-hidden bg-[#0B1F3A] px-5 pb-36 pt-16 text-white sm:px-8 sm:pb-40 sm:pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.2),transparent_48%)]" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-200">
              <PackageSearch className="h-4 w-4 text-red-400" aria-hidden="true" />
              Shipment tracking
            </span>
            <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">
              Track Your Shipment
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Enter your LR number to get real-time updates on your shipment.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 -mt-24 px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-4xl">
          <form
            onSubmit={handleTrack}
            className="rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_24px_70px_rgba(11,31,58,0.14)] sm:p-8"
          >
            <label htmlFor="lr-number" className="block text-sm font-bold text-slate-800">
              Lorry Receipt (LR) Number
            </label>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <div className="relative min-w-0 flex-1">
                <PackageSearch
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="lr-number"
                  name="lrNumber"
                  value={lrNumber}
                  onChange={(event) => {
                    setLrNumber(event.target.value);
                    setError("");
                  }}
                  required
                  autoComplete="off"
                  placeholder="Enter LR Number e.g., LR-1001"
                  className="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-base font-semibold text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-100"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-7 text-sm font-bold text-white shadow-lg shadow-red-900/15 transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Searching
                  </>
                ) : (
                  <>
                    Track Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Your LR number can be found on your booking receipt.
            </p>
          </form>

          {error && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p>{error}</p>
            </div>
          )}

          {loading && (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 animate-pulse rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="h-5 w-44 rounded bg-slate-200" />
              <div className="mt-4 h-10 w-48 rounded-full bg-slate-100" />
              <div className="mt-9 space-y-7">
                {[0, 1, 2].map((item) => (
                  <div key={item} className="flex gap-4">
                    <div className="h-9 w-9 rounded-full bg-slate-200" />
                    <div className="flex-1 space-y-2 pt-1">
                      <div className="h-4 w-2/5 rounded bg-slate-200" />
                      <div className="h-3 w-1/3 rounded bg-slate-100" />
                    </div>
                  </div>
                ))}
              </div>
              <span className="sr-only">Loading tracking details</span>
            </div>
          )}

          {shipment && !loading && (
            <section
              aria-live="polite"
              className="tracking-result-card mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_16px_50px_rgba(11,31,58,0.08)]"
            >
              <div className="border-b border-slate-100 p-6 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                      Shipment status
                    </p>
                    <h2 className="mt-2 text-2xl font-black text-[#0B1F3A]">
                      LR {shipment.lrNumber}
                    </h2>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#DC2626] px-4 py-2 text-sm font-bold text-white shadow-md shadow-red-900/20">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
                    </span>
                    <StatusIcon className="h-4 w-4" aria-hidden="true" />
                    {shipment.status}
                  </span>
                </div>

                <div className="mt-7 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:gap-6 sm:p-6">
                  <div className="flex min-w-0 flex-col items-start gap-2 sm:flex-row sm:gap-3">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-[#0B1F3A]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Origin</p>
                      <p className="mt-1 break-words text-base font-extrabold text-[#0B1F3A] sm:text-lg">{shipment.origin}</p>
                    </div>
                  </div>
                  <div className="flex min-w-8 items-center justify-center text-[#0B1F3A] sm:min-w-24">
                    <span className="h-px flex-1 border-t-2 border-dashed border-slate-300" />
                    <span className="mx-1.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-white shadow-md sm:mx-2">
                      <Truck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="h-px flex-1 border-t-2 border-dashed border-slate-300" />
                  </div>
                  <div className="flex min-w-0 flex-col items-end gap-2 text-right sm:flex-row sm:gap-3 sm:text-left">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#DC2626]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Destination</p>
                      <p className="mt-1 break-words text-base font-extrabold text-[#0B1F3A] sm:text-lg">{shipment.destination}</p>
                    </div>
                  </div>
                </div>

                <div className="tracking-shipment-facts">
                  <div className="tracking-shipment-fact">
                    <Package className="h-4 w-4" aria-hidden="true" />
                    <span>Packages</span>
                    <strong>{Number(shipment.packages) || 0}</strong>
                  </div>
                  <div className="tracking-shipment-fact">
                    <Truck className="h-4 w-4" aria-hidden="true" />
                    <span>Weight</span>
                    <strong>{(Number(shipment.weight) || 0).toFixed(2)} kg</strong>
                  </div>
                  <div className="tracking-shipment-fact tracking-shipment-last-update">
                    <Clock3 className="h-4 w-4" aria-hidden="true" />
                    <span>Last update</span>
                    <strong>{lastUpdate ? formatEventDate(lastUpdate) : "—"}</strong>
                  </div>
                </div>
              </div>

              <div className="px-5 py-6 sm:px-8 sm:py-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1F3A] text-white">
                    <Truck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#0B1F3A]">Tracking history</h3>
                    <p className="text-xs text-slate-500">Shipment movement updates</p>
                  </div>
                </div>

                <div className="tracking-timeline-viewport">
                  <div
                    className="tracking-timeline-canvas"
                    style={{ minWidth: `${Math.max(1, timeline.length) * 170}px` }}
                  >
                    <div
                      className="tracking-track-rail"
                      style={{
                        left: `${trackInset}%`,
                        right: `${trackInset}%`,
                        "--tracking-progress": `${progress}%`,
                      }}
                      aria-hidden="true"
                    >
                      <span className="tracking-road-line" />
                      <span className="tracking-road-progress" style={{ width: `${progress}%` }} />
                      <span className="tracking-moving-truck">
                        <Truck className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <ol
                      className="tracking-timeline"
                      style={{ gridTemplateColumns: `repeat(${Math.max(1, timeline.length)}, minmax(150px, 1fr))` }}
                    >
                  {timeline.map((item, index) => {
                    const isCompleted = index < currentIndex;
                    const isCurrent = index === currentIndex;
                    const isPending = index > currentIndex;
                    const eventName = String(item.event || "").toLowerCase();
                    const EventIcon = eventName.includes("dispatch") || eventName.includes("transit")
                      ? Truck
                      : eventName.includes("reach") || eventName.includes("hub")
                        ? MapPin
                        : eventName.includes("book")
                          ? Package
                          : CheckCircle2;
                    return (
                      <li
                        key={`${item.event}-${item.timestamp}`}
                        className={`tracking-step${isCompleted ? " is-completed" : ""}${isCurrent ? " is-current" : ""}${isPending ? " is-pending" : ""}`}
                        style={{ animationDelay: `${Math.min(index * 70, 560)}ms` }}
                      >
                        <span
                          className="tracking-step-marker"
                          aria-label={isCompleted ? "Completed" : isCurrent ? "Current status" : "Pending"}
                        >
                          {isCompleted ? (
                            <Check className="h-4 w-4" aria-hidden="true" />
                          ) : isCurrent ? (
                            <Clock3 className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <span className="tracking-pending-dot" />
                          )}
                        </span>
                        <div className="tracking-step-card">
                          <time className="tracking-step-time">{formatEventDate(item.timestamp)}</time>
                          <p className="tracking-step-title">
                            <EventIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{item.event}</span>
                          </p>
                          {item.location && (
                            <p className="tracking-step-location">
                              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{item.location}</span>
                            </p>
                          )}
                          {item.note && <p className="tracking-step-note">{item.note}</p>}
                        </div>
                      </li>
                    );
                  })}
                    </ol>
                  </div>
                </div>
                <p className="tracking-scroll-hint">Scroll to view all shipment updates</p>
              </div>
            </section>
          )}

          {!shipment && !loading && !error && (
            <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 py-10 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0B1F3A] shadow-sm">
                <PackageSearch className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-extrabold text-[#0B1F3A]">Your shipment updates, all in one place</h2>
              <p className="mt-2 text-sm text-slate-500">
                Enter the LR number above to view its latest tracking history.
              </p>
            </div>
          )}

          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-slate-500">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            Shipment information is securely matched using your LR number.
          </p>
        </div>
      </section>
    </PublicPageLayout>
  );
}

export default function TrackPage() {
  return (
    <Suspense
      fallback={
        <PublicPageLayout>
          <div className="flex min-h-[50vh] items-center justify-center">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-[#DC2626]" />
            <span className="sr-only">Loading tracking page</span>
          </div>
        </PublicPageLayout>
      }
    >
      <TrackPageContent />
    </Suspense>
  );
}
