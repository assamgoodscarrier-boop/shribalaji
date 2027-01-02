"use client";

import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  MapPin,
  PackageCheck,
  Quote,
  Star,
  Truck,
  Warehouse,
} from "lucide-react";
import Reveal from "@/components/public/Reveal";

const steps = [
  {
    icon: Boxes,
    title: "Enquiry / Booking",
    text: "Share route and cargo details. The team reviews availability and confirms the next step.",
  },
  {
    icon: MapPin,
    title: "Pickup / Loading",
    text: "Coordinate pickup, vehicle assignment, loading, and documentation.",
  },
  {
    icon: Truck,
    title: "Transit / Tracking",
    text: "Move the shipment and provide updates or help when exceptions occur.",
  },
  {
    icon: PackageCheck,
    title: "Delivery / POD",
    text: "Complete final delivery and share proof of delivery where applicable.",
  },
];

const fleet = [
  { icon: Truck, title: "Modern fleet", text: "Vehicles assigned for the route and cargo." },
  { icon: Boxes, title: "Wide network", text: "Coordination across North India and the Northeast." },
  { icon: PackageCheck, title: "Tracking support", text: "LR-based updates and operational follow-up." },
  { icon: Warehouse, title: "Cargo care", text: "Careful loading, handling, and delivery coordination." },
];

const testimonials = [
  {
    quote:
      "The team kept our shipment moving and answered questions quickly through pickup and delivery.",
    name: "Logistics Manager",
    place: "Manufacturing customer",
  },
  {
    quote:
      "Booking was straightforward and the communication made it easier to plan around our production schedule.",
    name: "Operations Lead",
    place: "Business services",
  },
  {
    quote:
      "We appreciated the clear coordination and follow-up on a time-sensitive route.",
    name: "Distribution Manager",
    place: "Retail operations",
  },
];

export default function HomeShowcase() {
  return (
    <>
      <section className="bg-slate-50 px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0B1F3A] sm:text-4xl">
              A clear process, stage by stage.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              From first enquiry to final proof of delivery, keep the journey
              organized and easy to follow.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 100}>
              <article
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1F3A] text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-extrabold tracking-[0.16em] text-slate-400">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-extrabold text-[#0B1F3A]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="grid gap-5 sm:grid-cols-2">
            {fleet.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#DC2626]/30 hover:shadow-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[#DC2626]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-extrabold text-[#0B1F3A]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="rounded-2xl bg-[#0B1F3A] p-7 text-white sm:p-9">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-red-400">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-black">Covered where it matters</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Our network connects origin, transit, and destination coordination.
              Confirm service on your lane and pincodes with our team.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Haryana", "Punjab & Chandigarh", "Assam & Northeast", "Pan-India routes"].map((place) => (
                <span
                  key={place}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  {place}
                </span>
              ))}
            </div>
            <Link
              href="/coverage"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-red-300"
            >
              View coverage <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
              Customer stories
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0B1F3A] sm:text-4xl">
              What customers value about working with us.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.name}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <Quote className="h-6 w-6 text-[#DC2626]/40" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F3A] text-xs font-black text-white">
                    {item.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-extrabold text-[#0B1F3A]">{item.name}</span>
                    <span className="block text-xs text-slate-500">{item.place}</span>
                  </span>
                  <span className="ml-auto flex text-[#DC2626]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-3.5 w-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
