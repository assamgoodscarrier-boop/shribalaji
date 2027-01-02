import {
  Boxes,
  Clock3,
  Container,
  PackageCheck,
  Truck,
} from "lucide-react";
import PageHero from "@/components/public/PageHero";
import PublicPageLayout from "@/components/layout/PublicPageLayout";
import Reveal from "@/components/public/Reveal";

const services = [
  {
    id: "full-truck-load",
    icon: Truck,
    title: "Full Truck Load (FTL)",
    description:
      "Dedicated vehicle movement for larger consignments that need the full truck capacity.",
  },
  {
    id: "part-truck-load",
    icon: PackageCheck,
    title: "Part Truck Load (PTL)",
    description:
      "A practical option for smaller consignments moving alongside compatible freight.",
  },
  {
    id: "warehousing",
    icon: Boxes,
    title: "Warehousing",
    description:
      "Coordination for temporary storage and cargo handling as part of your transport plan.",
  },
  {
    id: "express-delivery",
    icon: Clock3,
    title: "Express Delivery",
    description:
      "Discuss time-sensitive delivery requirements with our team before booking.",
  },
  {
    id: "container-movement",
    icon: Container,
    title: "Container movement",
    description:
      "Containerized transport options for cargo that needs a secure, enclosed journey.",
  },
];

export default function ServicesPage() {
  return (
    <PublicPageLayout>
      <PageHero
        eyebrow="Our services"
        title="Freight services built around your cargo."
        description="Explore transport and handling options, then talk to our team to find the right fit for your shipment."
      />
      <section className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 90}>
            <article
              id={id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-700">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-lg font-extrabold text-[#0B1F3A]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </article>
            </Reveal>
          ))}
        </div>
      </section>
    </PublicPageLayout>
  );
}
