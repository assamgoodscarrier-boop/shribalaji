import Link from "next/link";
import PublicPageLayout from "@/components/layout/PublicPageLayout";
import PageHero from "@/components/public/PageHero";
import { contactInfo, mailHref, telHref, whatsappLink } from "@/lib/contactInfo";

const sections = [
  {
    title: "1. Who we are",
    body: `Shri Balaji Transport is a logistics and transport provider operating from its office in Panchkula, Haryana. This website explains how the company's services, information, and communications are provided. Contact: ${contactInfo.address} · ${contactInfo.phone} · ${contactInfo.email}.`,
  },
  {
    title: "2. Services and bookings",
    body: "We provide freight and transport services such as FTL, PTL, express cargo, warehousing support, and door-to-door movement. Bookings are confirmed only after the company shares availability, quotation, transit expectations, and any conditions. Customers should provide accurate shipment and contact information.",
  },
  {
    title: "3. Responsibilities",
    body: "The company will handle movements and coordination within the confirmed booking. Customers are responsible for accurate cargo descriptions, documents, and contact details, and for complying with applicable laws and carrier instructions.",
  },
  {
    title: "4. Delays and changes",
    body: "Transport can be affected by weather, road conditions, traffic, customs, or other factors outside the company's reasonable control. The company will make reasonable efforts to inform customers about delays or changes and to coordinate an alternative where possible.",
  },
  {
    title: "5. Cargo and liability",
    body: "Cargo is handled with care. Liability is limited to the extent permitted by applicable law and the agreed transport terms. High-value or special cargo should be declared and insured where offered. The company does not accept responsibility for items prohibited by law or unsuitable for the selected mode of transport.",
  },
  {
    title: "6. Payments and invoices",
    body: "Charges, payment terms, and invoices are based on the confirmed quotation and account arrangement. Customers should resolve billing queries promptly. Late or disputed payments may affect future service.",
  },
  {
    title: "7. Website and intellectual property",
    body: "This website and its content are provided for information. The company may update, correct, or remove content at any time. Copy, design, logos, and other materials may not be reused without permission.",
  },
  {
    title: "8. Privacy",
    body: "Personal information provided through the website is used to handle enquiries, bookings, and support. The company is committed to protecting it and sharing it only with parties involved in the shipment or required by law. See our Privacy Policy for details.",
  },
  {
    title: "9. Limitation of liability",
    body: "To the extent permitted by law, the company is not liable for indirect, incidental, or consequential losses, or for losses caused by events beyond its reasonable control. Nothing in these terms excludes liability that cannot be excluded by law.",
  },
  {
    title: "10. Changes and contact",
    body: "The company may update these Terms & Conditions. Continued use of the website or services after changes indicates acceptance. Questions may be sent to the contact email or phone number listed above.",
  },
];

export default function TermsPage() {
  return (
    <PublicPageLayout>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="The terms that apply when using this website and booking logistics services with Shri Balaji Transport."
      />

      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl bg-[#0B1F3A] p-6 text-white sm:p-9">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-red-400">
              Last updated
            </p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
              Freight and service terms
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Please read these terms carefully before booking a shipment or using
              this website. They form part of the agreement between you and Shri
              Balaji Transport.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{section.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-[#FDF2F2] p-6 text-sm leading-7 text-slate-700 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p>
              Questions about these terms? Contact the team before booking.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${telHref}`}
                className="inline-flex rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-bold text-white hover:bg-[#15304f]"
              >
                {contactInfo.phone}
              </a>
              <a
                href={mailHref}
                className="inline-flex rounded-xl border border-[#0B1F3A]/20 px-5 py-3 text-sm font-bold text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white"
              >
                {contactInfo.email}
              </a>
              <Link
                href="/faq"
                className="inline-flex rounded-xl border border-[#DC2626]/30 px-5 py-3 text-sm font-bold text-[#DC2626] hover:bg-[#DC2626] hover:text-white"
              >
                Read FAQ
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </PublicPageLayout>
  );
}
