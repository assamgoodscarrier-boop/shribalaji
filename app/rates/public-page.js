import PublicPageLayout from "@/components/layout/PublicPageLayout";
import PageHero from "@/components/public/PageHero";
import PublicRateRequest from "@/components/public/PublicRateRequest";

export default function PublicRatesPage() {
  return (
    <PublicPageLayout>
      <PageHero
        eyebrow="Freight rates"
        title="A clear quote starts with your route."
        description="Share your origin, destination, and cargo weight so our team can confirm the applicable freight rate."
      />
      <section className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <PublicRateRequest />
        </div>
      </section>
    </PublicPageLayout>
  );
}
