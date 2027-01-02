"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Boxes,
  Check,
  Clock3,
  Headset,
  PackageCheck,
  MapPin,
  Building2,
  Star,
  Quote,
  ShieldCheck,
  Truck,
  Warehouse,
  Zap,
} from "lucide-react";
import PublicFooter from "@/components/layout/PublicFooter";
import PublicNavbar from "@/components/layout/PublicNavbar";
import HomeShowcase from "@/components/public/HomeShowcase";
import Reveal from "@/components/public/Reveal";

function CountUp({ end, suffix = "", decimals = 0, duration = 2000 }) {
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted || !elementRef.current) return;

    const element = elementRef.current;
    const format = (value) => `${value.toFixed(decimals)}${suffix}`;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      element.textContent = format(end);
      return;
    }

    let frameId;
    let startTime;

    function animate(timestamp) {
      if (startTime === undefined) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;
      element.textContent = format(end * easedProgress);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    }

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [decimals, duration, end, hasStarted, suffix]);

  return (
    <span
      ref={elementRef}
      aria-label={`${end.toFixed(decimals)}${suffix}`}
      aria-live="off"
    >
      {`${(0).toFixed(decimals)}${suffix}`}
    </span>
  );
}

const stats = [
  { end: 500, suffix: "+", label: "Trucks", icon: Truck },
  { end: 10, suffix: "M+", label: "Deliveries", icon: PackageCheck },
  { end: 99.9, suffix: "%", decimals: 1, label: "On-Time", icon: Clock3 },
  { end: 50, suffix: "+", label: "Branches", icon: Boxes },
];

const services = [
  {
    icon: Truck,
    title: "Full Truck Load",
    acronym: "FTL",
    description:
      "Dedicated vehicle capacity for larger consignments and direct, planned routes.",
    href: "/services#full-truck-load",
  },
  {
    icon: PackageCheck,
    title: "Part Truck Load",
    acronym: "PTL",
    description:
      "Flexible freight movement for smaller loads sharing space with compatible cargo.",
    href: "/services#part-truck-load",
  },
  {
    icon: Warehouse,
    title: "Warehousing",
    acronym: "STORAGE",
    description:
      "Coordinated storage and cargo handling to support your supply chain needs.",
    href: "/services#warehousing",
  },
  {
    icon: Zap,
    title: "Express Cargo",
    acronym: "PRIORITY",
    description:
      "Priority transport options for time-sensitive shipments and business demands.",
    href: "/services#express-delivery",
  },
];

const benefits = [
  "GPS-enabled fleet",
  "Real-time ERP tracking",
  "Insured cargo options",
  "24/7 customer support",
];

export default function HomePage() {
  const [lrNumber, setLrNumber] = useState("");
  const router = useRouter();

  function handleTrack(event) {
    event.preventDefault();
    const lr = lrNumber.trim();
    if (!lr) return;
    router.push(`/track?lr=${encodeURIComponent(lr)}`);
  }

  return (
    <main className="min-h-screen overflow-x-clip bg-[#F8FAFC] text-slate-900">
      <PublicNavbar />

      <section className="relative isolate min-h-[620px] bg-[#0B1F3A] sm:min-h-[680px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2200&q=85')",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F3A]/95 via-[#0B1F3A]/80 to-[#0B1F3A]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 top-16 -z-10 h-72 w-72 animate-float rounded-full bg-[#DC2626]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute right-1/4 top-40 -z-10 h-40 w-40 animate-pulse-slow rounded-full bg-white/10 blur-2xl"
        />

        <div className="mx-auto flex max-w-7xl items-center px-5 pb-36 pt-24 sm:px-8 sm:pb-40 sm:pt-28 lg:min-h-[680px] lg:pb-44">
          <div className="max-w-3xl">
            <Reveal direction="left">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
              Shri Balaji Transport
            </p>
            </Reveal>
            <Reveal delay={80} direction="left">
            <h1 className="mt-7 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Moving India&apos;s Freight,
              <span className="mt-2 block">
                <span className="text-[#DC2626]">Reliably</span> &amp; Securely.
              </span>
            </h1>
            </Reveal>
            <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
              Experience seamless pan-India logistics with our modern fleet
              and real-time tracking.
            </p>
            </Reveal>
            <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="/contact"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#DC2626] px-7 text-sm font-extrabold text-white shadow-lg shadow-red-950/25 transition hover:-translate-y-0.5 hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300/50"
              >
                Get a Quote / Enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/track"
                className="inline-flex min-h-14 items-center justify-center rounded-xl border border-white/60 bg-white/5 px-7 text-sm font-extrabold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#0B1F3A] focus:outline-none focus:ring-4 focus:ring-white/30"
              >
                Track Shipment
              </a>
            </div>
            </Reveal>
            <Reveal delay={320}>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-300">
              {["Safe Handling", "On-Time Delivery", "Pan-India & Northeast", "Dedicated Support"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                    {badge}
                  </span>
                ),
              )}
            </div>
            </Reveal>
          </div>
        </div>

        <div
          id="track"
          className="absolute inset-x-0 bottom-0 z-10 translate-y-1/2 px-5 sm:px-8"
        >
          <div className="mx-auto max-w-5xl rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_24px_70px_-24px_rgba(11,31,58,0.42)] sm:p-7 lg:flex lg:items-center lg:gap-8">
            <div className="mb-5 lg:mb-0 lg:w-2/5">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#DC2626]">
                Shipment updates
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0B1F3A] sm:text-3xl">
                Track Your Shipment
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Enter your LR or docket number to request an update.
              </p>
            </div>
            <form onSubmit={handleTrack} className="min-w-0 flex-1">
              <label
                htmlFor="lr-number"
                className="sr-only"
              >
                Enter LR / Docket Number
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="lr-number"
                  name="lrNumber"
                  type="text"
                  required
                  value={lrNumber}
                  onChange={(event) => setLrNumber(event.target.value)}
                  placeholder="Enter LR / Docket Number"
                  className="h-14 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#DC2626] focus:bg-white focus:ring-4 focus:ring-red-100"
                />
                <button
                  type="submit"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-6 text-sm font-extrabold text-white transition hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-200"
                >
                  Track Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Enter your LR number to see real-time updates.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section aria-label="Trusted logistics highlights" className="overflow-hidden border-y border-slate-200 bg-white py-4">
        <div className="flex w-max animate-marquee items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {[
                "Pan-India transport",
                "Live LR tracking",
                "GPS-enabled fleet",
                "Cargo documentation",
                "Dedicated support",
              ].map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="mx-5 inline-flex items-center gap-3 whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.16em] text-[#0B1F3A] sm:mx-8"
                >
                  <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section
        aria-label="Company highlights"
        className="bg-gradient-to-b from-slate-100 to-[#F8FAFC] px-5 pb-20 pt-44 sm:px-8 sm:pt-40 lg:pt-36"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {stats.map(({ end, suffix, decimals, label, icon: Icon }, index) => (
            <Reveal key={label} delay={index * 90}>
            <article
              className="flex min-h-32 items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#DC2626]">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-2xl font-black tracking-tight text-[#0B1F3A] sm:text-3xl">
                  <CountUp end={end} suffix={suffix} decimals={decimals} />
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-500 sm:text-sm">
                  {label}
                </p>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="services" className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
              Logistics, built around you
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0B1F3A] sm:text-4xl">
              Our Premium Services
            </h2>
            <span className="mx-auto mt-5 block h-1 w-16 rounded-full bg-[#DC2626]" />
            <p className="mt-5 text-base leading-7 text-slate-600">
              Flexible transport and cargo solutions to keep your business
              moving, from first mile to final delivery.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, acronym, description, href }, index) => (
              <Reveal key={title} delay={index * 100} direction={index % 2 ? "right" : "left"}>
              <a
                href={href}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-2 hover:border-[#DC2626]/30 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#DC2626] transition group-hover:bg-[#DC2626] group-hover:text-white">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-extrabold tracking-[0.16em] text-slate-400">
                    {acronym}
                  </span>
                </div>
                <h3 className="mt-7 text-lg font-extrabold text-[#0B1F3A]">
                  {title}
                </h3>
                <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-slate-600">
                  {description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#DC2626]">
                  Learn more
                  <ArrowRight
                    className="h-4 w-4 transition group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="absolute -bottom-4 -left-4 h-2/3 w-2/3 rounded-3xl bg-[#DC2626]" />
            <img
              src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=85"
              alt="Modern freight truck on a highway"
              className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
              loading="lazy"
            />
            <div className="absolute bottom-5 left-5 rounded-2xl bg-white/95 px-5 py-4 shadow-lg backdrop-blur-sm sm:bottom-7 sm:left-7">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Every mile matters
              </p>
              <p className="mt-1 text-lg font-black text-[#0B1F3A]">
                Freight you can count on
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
              The SBT advantage
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-black leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              Your cargo deserves a smarter journey.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              We bring reliable people, connected systems, and thoughtful
              coordination together to make every shipment easier to manage.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DC2626] text-white">
                    <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold text-[#0B1F3A]">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href="/services"
              className="mt-9 inline-flex items-center gap-2 text-sm font-extrabold text-[#0B1F3A] transition hover:text-[#DC2626]"
            >
              Explore our services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#0B1F3A] px-6 py-12 shadow-xl sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-32 h-72 w-72 rounded-full border-[36px] border-[#DC2626]/25"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-[#DC2626]/20 blur-3xl"
          />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-red-300">
                Let&apos;s get moving
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
                Ready to move your goods?
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Tell us what you need to move. Our team is ready to help plan
                the next step.
              </p>
            </div>
            <a
              href="/contact"
              className="inline-flex min-h-14 shrink-0 items-center justify-center gap-3 rounded-xl bg-[#DC2626] px-7 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300/50"
            >
              Contact Sales
              <Headset className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <HomeShowcase />

      <PublicFooter />
    </main>
  );
}
