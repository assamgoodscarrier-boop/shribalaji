import { ArrowRight, Container, Truck } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/public/PageHero";
import PublicPageLayout from "@/components/layout/PublicPageLayout";

const vehicles = [
  {
    title: "32 ft MXL",
    description: "For high-volume consignments and longer-haul cargo requirements.",
    icon: Truck,
    capacity: "Long-haul • High volume",
  },
  {
    title: "22 ft truck",
    description: "A versatile vehicle option for regional and intercity freight.",
    icon: Truck,
    capacity: "Regional • Flexible",
  },
  {
    title: "Container vehicles",
    description: "Enclosed transport options for cargo requiring covered movement.",
    icon: Container,
    capacity: "Enclosed • Secure",
  },
];

export default function FleetPage() {
  return (
    <PublicPageLayout>
      <PageHero
        eyebrow="Fleet options"
        title="The right vehicle for your load."
        description="Tell us what you’re shipping and our team can help coordinate a suitable vehicle for the route."
      />
      <section className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {vehicles.map(({ title, description, icon: Icon, capacity }) => (
            <article key={title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex h-48 items-center justify-center bg-gradient-to-br from-[#0B1F3A] to-slate-700">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-red-400">
                  <Icon className="h-12 w-12" aria-hidden="true" />
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-red-700">{capacity}</p>
                <h2 className="mt-2 text-xl font-extrabold text-[#0B1F3A]">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-7xl rounded-2xl bg-white p-6 text-center shadow-sm sm:p-8">
          <p className="text-sm leading-6 text-slate-600">
            Vehicle availability and suitability depend on route, cargo, and booking date.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            Discuss your requirement <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PublicPageLayout>
  );
}
