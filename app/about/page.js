import {
  Eye,
  HeartHandshake,
  ShieldCheck,
  Target,
  Timer,
} from "lucide-react";
import PublicPageLayout from "@/components/layout/PublicPageLayout";
import Reveal from "@/components/public/Reveal";

const values = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    description:
      "We put the care and safe handling of every consignment at the heart of the transport journey.",
  },
  {
    icon: Timer,
    title: "On-Time Delivery",
    description:
      "Thoughtful planning and clear coordination help keep shipments moving to schedule.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Focus",
    description:
      "We listen, communicate clearly, and work to make every customer interaction straightforward.",
  },
];

export default function AboutPage() {
  return (
    <PublicPageLayout>
      <div className="bg-slate-50">
        <section className="relative overflow-hidden bg-[#0B1F3A] px-5 py-16 text-center text-white sm:px-8 sm:py-24">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#DC2626]/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-4xl">
            <Reveal>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-red-400">
                Our story
              </p>
              <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                About Shri Balaji Transport
              </h1>
              <p className="mt-5 text-lg font-medium text-slate-300 sm:text-xl">
                Driven by trust, powered by technology.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative isolate mx-3 mb-3">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 z-0 h-2/3 w-2/3 rounded-3xl bg-[#DC2626]"
              />
              <img
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1000"
                alt="Freight truck on the highway"
                className="relative z-10 h-auto w-full rounded-2xl object-cover shadow-xl"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute bottom-4 right-4 z-20 rounded-xl border border-white/60 bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:bottom-6 sm:right-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                  Shri Balaji Transport
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#0B1F3A]">
                  Moving with purpose
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
                Who we are
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
                Your Trusted Logistics Partner
              </h2>
              <span className="mt-5 block h-1 w-16 rounded-full bg-[#DC2626]" />
              <p className="mt-6 text-base leading-7 text-slate-600">
                Every shipment carries a promise to your customer. At Shri
                Balaji Transport, we are committed to supporting that promise
                with careful coordination, clear communication, and dependable
                road transport.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Our journey is guided by a simple purpose: help businesses move
                goods across India safely and on time. We continue to bring
                people, a modern fleet, and connected technology together to
                make the transport experience more reliable and easier to
                manage.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
                Our purpose
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0B1F3A] sm:text-4xl">
                Mission &amp; Vision
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                The principles that guide how we serve customers and where we
                aspire to go.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <article className="rounded-2xl border border-slate-100 border-t-4 border-t-[#DC2626] bg-white p-7 shadow-lg sm:p-9">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#DC2626]">
                  <Target className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl font-black text-[#0B1F3A]">
                  Our Mission
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  To deliver goods safely and efficiently across India through
                  dependable transport, attentive service, and technology that
                  helps keep every shipment connected.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-100 border-t-4 border-t-[#DC2626] bg-white p-7 shadow-lg sm:p-9">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#DC2626]">
                  <Eye className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl font-black text-[#0B1F3A]">
                  Our Vision
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  To become India&apos;s most reliable and technology-driven
                  transport network, trusted by businesses to move their goods
                  with confidence.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
                What guides us
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0B1F3A] sm:text-4xl">
                Our Core Values
              </h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {values.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#DC2626]/30 hover:shadow-xl sm:p-8"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#DC2626]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-[#0B1F3A]">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PublicPageLayout>
  );
}
