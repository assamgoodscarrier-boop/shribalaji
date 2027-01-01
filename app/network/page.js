import Link from "next/link";
import { ArrowRight, Building2, MapPinned, Route } from "lucide-react";
import PageHero from "@/components/public/PageHero";
import PublicPageLayout from "@/components/layout/PublicPageLayout";
import { dbConnect } from "@/lib/mongodb";
import Branch from "@/models/Branch";

const hubs = [
  { city: "Panchkula", region: "Haryana", role: "Company office and operations coordination" },
  { city: "Chandigarh", region: "Tricity", role: "Pickup and delivery enquiries" },
  { city: "Ambala", region: "Haryana", role: "North India route coordination" },
  { city: "Guwahati", region: "Assam", role: "Northeast shipment enquiries" },
];

async function getBranches() {
  try {
    await dbConnect();
    const branches = await Branch.find({ status: "active" })
      .select("name city state")
      .sort({ city: 1 })
      .lean();
    return branches;
  } catch (error) {
    console.error("[network] branch lookup failed", error);
    return [];
  }
}

export default async function NetworkPage() {
  const branches = await getBranches();
  const branchCities = branches
    .map((branch) => `${branch.name} — ${branch.city}`)
    .filter(Boolean);

  return (
    <PublicPageLayout>
      <PageHero
        eyebrow="Our network"
        title="Connecting regional hubs with reliable coordination."
        description="Our network brings together origin, transit, and destination coordination. Ask us about your lane before booking."
      />
      <section className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-2xl bg-[#0B1F3A] p-7 text-white sm:p-9">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-red-400">
              <Route className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-extrabold">Coordinated movement</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              We coordinate shipment details across the route so customers can
              get clear information at each stage. Exact schedules and service
              availability are confirmed at booking.
            </p>
            <Link href="/track" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-red-300">
              Ask for an update <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {hubs.map(({ city, region, role }) => (
              <article key={city} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-700">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <MapPinned className="h-5 w-5 text-slate-300" aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-red-700">{region}</p>
                <h3 className="mt-1 text-lg font-extrabold text-[#0B1F3A]">{city}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{role}</p>
              </article>
            ))}
          </div>
        </div>

        {branchCities.length > 0 && (
          <div className="mx-auto mt-8 max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#DC2626]">
              Active branch locations
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {branchCities.map((branch) => (
                <li key={branch} className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                  {branch}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </PublicPageLayout>
  );
}
