"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Phone, MessageCircle } from "lucide-react";
import PublicPageLayout from "@/components/layout/PublicPageLayout";
import PageHero from "@/components/public/PageHero";
import { contactInfo, mailHref, telHref, whatsappLink } from "@/lib/contactInfo";

const faqs = [
  {
    category: "Booking",
    question: "How do I book a shipment with Shri Balaji Transport?",
    answer:
      "Submit an enquiry through the contact page, call or WhatsApp the team, or request a booking online. Share pickup and delivery pincodes, cargo details, and any special handling requirements. Our team will confirm availability, transit time, and quotation before you confirm.",
  },
  {
    category: "LR",
    question: "What is an LR and where can I see it?",
    answer:
      "An LR (Lorry Receipt) is a transport document that records your consignment, route, and movement details. You can view an LR using its number from the Track page or from the delivery team. The LR helps create a clear record of the shipment.",
  },
  {
    category: "Tracking",
    question: "How can I track my shipment?",
    answer:
      "Use the Track page with your LR or docket number. If tracking updates are available, you will see the latest movement status. For urgent issues, call or WhatsApp the team so they can check the shipment directly.",
  },
  {
    category: "Delivery",
    question: "How is delivery handled and how long does it take?",
    answer:
      "Delivery time depends on distance, route conditions, and cargo requirements. Our team confirms the estimated transit time at booking. Delivery is coordinated from pickup to final destination, and special instructions are shared with the operations team.",
  },
  {
    category: "Billing",
    question: "How is the transport charge calculated and paid?",
    answer:
      "Charges are based on the confirmed transport details, such as vehicle type, distance, cargo, and any additional services. The quote is confirmed before booking. Payment terms and invoices are shared according to your account arrangement.",
  },
  {
    category: "POD",
    question: "What is a POD and how do I receive one?",
    answer:
      "A POD (Proof of Delivery) records delivery details such as recipient acknowledgement and delivery information. It is typically shared after delivery. If you need a copy, contact the team with your LR or delivery reference.",
  },
  {
    category: "Support",
    question: "How can I reach customer support?",
    answer:
      "Call +91 9056762686, WhatsApp the team, or send an enquiry through the contact page. Support is available Monday to Saturday from 9:00 AM to 8:00 PM, with an urgent helpline for shipments.",
  },
];

const quickLinks = [
  {
    title: "Track a shipment",
    text: "Use your LR or docket number to request updates.",
    href: "/track",
  },
  {
    title: "Book an enquiry",
    text: "Share route and cargo details with our team.",
    href: "/contact",
  },
  {
    title: "Talk to us",
    text: "Call or WhatsApp for urgent assistance.",
    href: `tel:${telHref}`,
  },
];

export default function FaqPage() {
  const [open, setOpen] = useState(0);

  return (
    <PublicPageLayout>
      <PageHero
        eyebrow="FAQ"
        title="Answers before you move."
        description="Clear information about booking, LR documents, tracking, delivery, billing, POD, and support."
      />

      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-3">
            {faqs.map((item, index) => {
              const isOpen = open === index;
              return (
                <article
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-[#DC2626]/30"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                    aria-expanded={isOpen}
                  >
                    <span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                        {item.category}
                      </span>
                      <span className="mt-1 block text-sm font-bold text-[#0B1F3A] sm:text-base">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-5 text-sm leading-7 text-slate-600 sm:px-7">
                      {item.answer}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <aside className="h-fit rounded-2xl bg-[#0B1F3A] p-7 text-white shadow-lg sm:p-9 lg:sticky lg:top-28">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-red-400">
              Still need help?
            </p>
            <h2 className="mt-3 text-2xl font-black leading-tight">
              Our team can help with your shipment.
            </h2>
            <div className="mt-6 space-y-3">
              {quickLinks.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="block rounded-xl bg-white/10 p-4 transition hover:bg-white/15"
                >
                  <p className="text-sm font-bold">{item.title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-300">{item.text}</p>
                </Link>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3">
              <a
                href={`tel:${telHref}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Support
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Open Enquiry Form
              </Link>
            </div>
            <p className="mt-6 text-xs leading-5 text-slate-300">
              {contactInfo.hours} · {contactInfo.support}
            </p>
          </aside>
        </div>
      </section>
    </PublicPageLayout>
  );
}
