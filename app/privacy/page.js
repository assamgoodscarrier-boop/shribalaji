import Link from "next/link";
import PublicPageLayout from "@/components/layout/PublicPageLayout";
import PageHero from "@/components/public/PageHero";
import { contactInfo, mailHref, telHref, whatsappLink } from "@/lib/contactInfo";

const items = [
  {
    title: "Information we collect",
    body: "We collect details you provide through contact forms, phone, WhatsApp, or business communications, such as your name, email, phone, company, pickup/delivery locations, and shipment requirements. We may also collect standard technical information used by the website.",
  },
  {
    title: "How we use it",
    body: "We use information to respond to enquiries, prepare quotations, coordinate bookings and transport, manage invoices and support, and improve our services. We do not use personal information for purposes you have not agreed to or that are not permitted by applicable law.",
  },
  {
    title: "Who we share it with",
    body: "Information may be shared with operational teams, transport partners, warehouse or delivery personnel, payment or IT providers, and other parties involved in a shipment, as needed. It may also be shared where required by law or to protect rights and safety.",
  },
  {
    title: "Retention and security",
    body: "We retain information only as long as needed for the business purpose, legal obligations, or dispute resolution. Reasonable technical and organizational measures are used to protect information, but no online system can guarantee complete security.",
  },
  {
    title: "Your choices",
    body: "You may ask to access, correct, or update your information, or ask how we use it. Requests may be limited where applicable law allows or where records are needed for a transaction, legal requirement, or dispute. Contact us using the details below.",
  },
  {
    title: "Cookies and website usage",
    body: "The website may use basic cookies and analytics to understand usage and improve the experience. You can control cookies through your browser settings. Some features may work differently if cookies are disabled.",
  },
  {
    title: "Children",
    body: "This website is not directed at children. We do not knowingly collect personal information from children without appropriate consent.",
  },
  {
    title: "Changes",
    body: "We may update this Privacy Policy from time to time. The updated version will be posted on this page with a new effective date.",
  },
];

export default function PrivacyPage() {
  return (
    <PublicPageLayout>
      <PageHero
        eyebrow="Privacy"
        title="Privacy Policy"
        description="How Shri Balaji Transport handles personal information shared through this website."
      />

      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl bg-[#0B1F3A] p-6 text-white sm:p-9">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-red-400">
              Your privacy matters
            </p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
              We treat enquiry and shipment information responsibly.
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              This policy explains the types of information we may collect, how we
              use it, and your choices. It applies to this website and the
              enquiry process.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {items.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <h2 className="text-lg font-extrabold text-[#0B1F3A]">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-[#FDF2F2] p-6 text-sm leading-7 text-slate-700 sm:p-8">
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">Contact us about privacy</h2>
            <p className="mt-2">
              Email {contactInfo.email} or call {contactInfo.phone}. You can also
              send a message through WhatsApp or the enquiry form.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={mailHref}
                className="inline-flex rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-bold text-white hover:bg-[#15304f]"
              >
                {contactInfo.email}
              </a>
              <a
                href={`tel:${telHref}`}
                className="inline-flex rounded-xl border border-[#0B1F3A]/20 px-5 py-3 text-sm font-bold text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white"
              >
                {contactInfo.phone}
              </a>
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
