"use client";

import { useState } from "react";
import { ArrowRight, BadgeIndianRupee, Calculator, Package } from "lucide-react";

const inputClass =
  "mt-1.5 h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-4 focus:ring-red-100";

export default function PublicRateRequest() {
  const [submitted, setSubmitted] = useState(false);

  function submitRequest(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const values = {
      origin: String(formData.get("origin") || "").trim(),
      destination: String(formData.get("destination") || "").trim(),
      weight: String(formData.get("weight") || "").trim(),
      cargo: String(formData.get("cargo") || "").trim(),
    };
    const message = [
      "Hello Shri Balaji Transport, please share a freight quote.",
      `Origin: ${values.origin}`,
      `Destination: ${values.destination}`,
      `Approx. weight: ${values.weight} kg`,
      `Cargo: ${values.cargo || "Not specified"}`,
    ].join("\n");
    window.open(
      `https://wa.me/919876543210?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
      <div className="rounded-2xl bg-[#0B1F3A] p-6 text-white sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-red-400">
          <Calculator className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-2xl font-extrabold">Get a freight quote</h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Share your route and cargo details. Our team can confirm the applicable
          rate and service availability for your consignment.
        </p>
        <div className="mt-7 space-y-4 border-t border-white/10 pt-6">
          <div className="flex gap-3">
            <Package className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
            <p className="text-sm leading-6 text-slate-300">
              Final freight depends on route, chargeable weight, cargo, and
              delivery requirements.
            </p>
          </div>
          <div className="flex gap-3">
            <BadgeIndianRupee className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
            <p className="text-sm leading-6 text-slate-300">
              We’ll reply with a quote through WhatsApp. No public rate card is
              assumed here.
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={submitRequest}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-bold text-slate-800">
            Origin
            <input className={inputClass} name="origin" required placeholder="City or pincode" />
          </label>
          <label className="text-sm font-bold text-slate-800">
            Destination
            <input className={inputClass} name="destination" required placeholder="City or pincode" />
          </label>
          <label className="text-sm font-bold text-slate-800">
            Approximate weight (kg)
            <input className={inputClass} name="weight" type="number" min="1" step="0.1" required placeholder="e.g. 250" />
          </label>
          <label className="text-sm font-bold text-slate-800">
            Cargo description <span className="font-normal text-slate-500">(optional)</span>
            <input className={inputClass} name="cargo" placeholder="What are you shipping?" />
          </label>
        </div>
        <button
          type="submit"
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 sm:w-auto"
        >
          Request a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        {submitted && (
          <p role="status" className="mt-4 text-sm font-medium text-green-700">
            Your quote request is ready in WhatsApp. Send the message to reach our team.
          </p>
        )}
      </form>
    </div>
  );
}
