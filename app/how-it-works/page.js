import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  CalendarCheck,
  Check,
  ClipboardList,
  MapPin,
  PackageCheck,
  Phone,
  Truck,
} from "lucide-react";
import PublicPageLayout from "@/components/layout/PublicPageLayout";
import PageHero from "@/components/public/PageHero";
import { contactInfo, mailHref, telHref, whatsappLink } from "@/lib/contactInfo";
import Reveal from "@/components/public/Reveal";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Enquiry / Booking",
    description:
      "Share pickup and delivery locations, cargo details, preferred timing, and any handling requirements. The team reviews the enquiry and confirms availability.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Pickup / Loading",
    description:
      "The transport team coordinates pickup, vehicle assignment, loading, and documentation. The LR and movement details are prepared as applicable.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Transit / Tracking",
    description:
      "The shipment moves across the route. Customers can request updates with the LR or docket number and the team coordinates any exceptions.",
  },
  {
    number: "04",
    icon: PackageCheck,
    title: "Delivery / POD",
    description:
      "Final delivery is coordinated, and proof of delivery is provided where applicable. Customers can request copies or follow up if any issue arises.",
  },
];

const notes = [
  "Clear communication at each stage",
  "Route and cargo-specific coordination",
  "Support for special handling",
  "Track enquiries with your LR number",
];

export default function HowItWorksPage() {
  return (
    <PublicPageLayout>
      <PageHero
        eyebrow="How it works"
        title="Four simple stages from enquiry to delivery."
        description="A coordinated process helps keep shipment details clear, expectations practical, and support available."
      />

      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 100}>
                <article
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#DC2626]/30 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1F3A] text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="text-3xl font-black text-slate-100" aria-hidden="true">
                      {step.number}
                    </span>
                  </div>
                  <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.18em] text-[#DC2626]">
                    Step {index + 1}
                  </p>
                  <h2 className="mt-2 text-xl font-black text-[#0B1F3A]">{step.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
                  {index < steps.length - 1 && (
                    <span className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-slate-300 lg:block">
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  )}
                </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 rounded-2xl bg-[#0B1F3A] p-7 text-white sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-red-400">
                Before you move
              </p>
              <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                What to share with the team
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {notes.map((note) => (
                  <li key={note} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DC2626] text-white">
                      <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {note}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-white/10 p-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-red-400">
                Start today
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Send your route and cargo details. The team will confirm what is
                possible and the next step.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
                >
                  Request an enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`tel:${telHref}`}
                    className="flex-1 rounded-xl border border-white/25 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-white/10"
                  >
                    {contactInfo.phone}
                  </a>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 rounded-xl border border-white/25 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-white/10"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#DC2626]">
              Questions?
            </p>
            <h2 className="mt-2 text-2xl font-black text-[#0B1F3A]">
              Talk to our transport team
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/track"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-[#0B1F3A] hover:bg-slate-50"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Track shipment
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-bold text-white hover:bg-[#15304f]"
            >
              <Boxes className="h-4 w-4" aria-hidden="true" /> Book enquiry
            </Link>
            <a
              href={`tel:${telHref}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
            >
              <Phone className="h-4 w-4" aria-hidden="true" /> Call
            </a>
            <a
              href={mailHref}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-[#0B1F3A] hover:bg-slate-50"
            >
              <PackageCheck className="h-4 w-4" aria-hidden="true" /> Email
            </a>
          </div>
        </div>
      </section>
    </PublicPageLayout>
  );
}
