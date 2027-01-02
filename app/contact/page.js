"use client";

import { useState } from "react";
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PublicPageLayout from "@/components/layout/PublicPageLayout";
import { contactInfo, whatsappLink } from "@/lib/contactInfo";
import Reveal from "@/components/public/Reveal";

const OFFICE_ADDRESS =
  "Plot No. 89/90, Industrial Area Phase-1, Panchkula, Haryana - 134113";

const inputClass =
  "mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-gray-400 focus:border-[#0B1F3A] focus:ring-4 focus:ring-[#0B1F3A]/10";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function sendMessage(event) {
    event.preventDefault();
    setError("");
    setSent(false);
    setSending(true);
    try {
      const formData = new FormData(event.currentTarget);
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name") || "").trim(),
          email: String(formData.get("email") || "").trim(),
          phone: String(formData.get("phone") || "").trim(),
          subject: String(formData.get("subject") || "").trim(),
          message: String(formData.get("message") || "").trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Unable to send enquiry");
      setSent(true);
      event.currentTarget.reset();
    } catch (err) {
      setError(err.message || "Unable to send enquiry");
    } finally {
      setSending(false);
    }
  }

  return (
    <PublicPageLayout>
      <section className="relative overflow-hidden bg-[#0B1F3A] px-5 py-16 text-white sm:px-8 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#DC2626]/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl">
          <Reveal direction="left">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-red-400">
              We&apos;re here to help
            </p>
            <h1 className="mt-4 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Get in Touch with Shri Balaji Transport
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Have a question about a shipment, route, or service? Our team is
              ready to help you find the right way forward.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:gap-10">
          <form
            onSubmit={sendMessage}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-lg sm:p-8 lg:p-10"
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#DC2626]">
              Send an enquiry
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0B1F3A] sm:text-3xl">
              Send us a Message
            </h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              Share a few details and we&apos;ll connect you with our team via
              WhatsApp.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold text-[#0B1F3A]">
                Full Name
                <input
                  className={inputClass}
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </label>
              <label className="text-sm font-bold text-[#0B1F3A]">
                Email Address
                <input
                  className={inputClass}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                />
              </label>
              <label className="text-sm font-bold text-[#0B1F3A]">
                Phone Number
                <input
                  className={inputClass}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91"
                  required
                />
              </label>
              <label className="text-sm font-bold text-[#0B1F3A]">
                Subject
                <input
                  className={inputClass}
                  name="subject"
                  type="text"
                  placeholder="How can we help?"
                  required
                />
              </label>
              <label className="text-sm font-bold text-[#0B1F3A] sm:col-span-2">
                Message
                <textarea
                  className={`${inputClass} min-h-36 resize-y`}
                  name="message"
                  rows={5}
                  placeholder="Tell us a little more about your enquiry..."
                  required
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {sending ? "Sending..." : "Send Message"}
            </button>
            {error && (
              <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}
            {sent && (
              <div role="status" className="mt-4 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
                <p>Thank you. Your enquiry has been received. Our team will contact you.</p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block font-bold underline underline-offset-2"
                >
                  Chat on WhatsApp instead
                </a>
              </div>
            )}
          </form>

          <aside className="rounded-2xl border border-slate-100 bg-white p-6 shadow-lg sm:p-8 lg:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#DC2626]">
              Find us
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0B1F3A] sm:text-3xl">
              Our Head Office
            </h2>

            <div className="mt-7 space-y-6">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#DC2626]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">Address</h3>
                  <address className="mt-1 max-w-md text-sm not-italic leading-6 text-gray-600">
                    {OFFICE_ADDRESS}
                  </address>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#DC2626]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">Mobile</h3>
                  <a
                    href="tel:+919056762686"
                    className="mt-1 inline-block text-sm text-gray-600 transition hover:text-[#DC2626]"
                  >
                    +91 9056762686
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#DC2626]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#0B1F3A]">Email</h3>
                  <a
                    href="mailto:info@shribalajitransport.com"
                    className="mt-1 inline-block break-all text-sm text-gray-600 transition hover:text-[#DC2626]"
                  >
                    info@shribalajitransport.com
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#DC2626]">
                  <Clock3 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">
                    Working Hours
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Mon - Sat: 9:00 AM to 8:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-slate-200">
              <iframe
                title="Map showing Shri Balaji Transport head office in Panchkula"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(OFFICE_ADDRESS)}&output=embed`}
                className="h-56 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex items-center justify-between gap-4 bg-slate-50 px-4 py-3">
                <p className="text-xs font-semibold text-slate-600">
                  Panchkula, Haryana
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE_ADDRESS)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 text-xs font-bold text-[#DC2626] transition hover:text-red-700"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </aside>
        </div>

        <div className="mx-auto mt-8 max-w-7xl rounded-2xl bg-[#0B1F3A] px-6 py-6 text-center shadow-lg sm:px-8 sm:py-7">
          <p className="text-sm font-semibold text-white sm:text-base">
            Need urgent support? Call our 24x7 Helpline:{" "}
            <a
              href="tel:+919056762686"
              className="font-extrabold text-red-400 underline decoration-red-400/50 underline-offset-4 transition hover:text-white"
            >
              +91 9056762686
            </a>
          </p>
        </div>
      </section>
    </PublicPageLayout>
  );
}
