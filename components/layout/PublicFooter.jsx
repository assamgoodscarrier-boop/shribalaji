import Link from "next/link";
import BrandLogo from "@/components/brand/BrandLogo";
import { contactInfo, mailHref, telHref, whatsappLink } from "@/lib/contactInfo";

const serviceLinks = [
  ["Full Truck Load", "/services#full-truck-load"],
  ["Part Truck Load", "/services#part-truck-load"],
  ["Express Cargo", "/services#express-delivery"],
  ["Warehousing", "/services#warehousing"],
  ["Door-to-Door", "/services#door-to-door"],
  ["Northeast Special", "/services#northeast-special"],
];

const quickLinks = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Services", "/services"],
  ["Coverage Area", "/coverage"],
  ["Our Network", "/network"],
  ["Fleet", "/fleet"],
  ["How It Works", "/how-it-works"],
  ["Track Shipment", "/track"],
  ["FAQ", "/faq"],
  ["Contact Us", "/contact"],
];

const badges = ["ISO 9001", "GST REGISTERED", "MSME", "PAN INDIA"];

function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="text-sm text-gray-300 transition hover:text-white"
    >
      {children}
    </Link>
  );
}

export default function PublicFooter() {
  return (
    <footer className="bg-[#0B1F3A] text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-[repeat(4,minmax(0,1fr))] lg:gap-8">
        <div className="min-w-0">
          <div className="inline-block rounded-xl bg-white p-2.5 shadow-lg">
            <BrandLogo inverted={false} height={44} />
          </div>
          <p className="mt-5 max-w-full break-words text-sm leading-6 text-gray-300">
            Moving goods across India with a modern fleet, branch network, and
            integrated ERP for every booking.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <li
                key={badge}
                className="rounded-full border border-gray-600 px-3 py-1 text-[10px] font-semibold tracking-wide text-gray-400"
              >
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#DC2626]">
            Services
          </h2>
          <ul className="mt-5 space-y-3">
            {serviceLinks.map(([label, href]) => (
              <li key={label}>
                <FooterLink href={href}>{label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#DC2626]">
            Quick Links
          </h2>
          <ul className="mt-5 space-y-3">
            {quickLinks.map(([label, href]) => (
              <li key={label}>
                <FooterLink href={href}>{label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#DC2626]">
            Contact
          </h2>
          <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-white">
            Head Office
          </h3>
          <address className="mt-2 space-y-3 break-words text-sm not-italic leading-6 text-gray-300">
            <p>{contactInfo.address}</p>
            <p>
              <a className="transition hover:text-white" href={`tel:${telHref}`}>
                {contactInfo.phone}
              </a>
            </p>
            <p>
              <a
                className="break-all transition hover:text-white"
                href={mailHref}
              >
                {contactInfo.email}
              </a>
            </p>
            <p>
              <a className="transition hover:text-white" href={whatsappLink()} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </p>
            <p>{contactInfo.hours}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-gray-700">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-5 py-5 text-center text-xs text-gray-400 sm:px-8 lg:flex-row lg:justify-between">
          <p>
            Copyright © {new Date().getFullYear()} Shri Balaji Transport. All
            Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-end">
            <Link href="/privacy" className="transition hover:text-white">Privacy</Link>
            <Link href="/terms" className="transition hover:text-white">Terms</Link>
            <Link href="/faq" className="transition hover:text-white">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
