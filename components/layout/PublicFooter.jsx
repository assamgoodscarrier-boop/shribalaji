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
const socialNetworks = ["Facebook", "Instagram", "X", "YouTube", "LinkedIn"];

function SocialMark({ network }) {
  if (network === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4z" fill="currentColor" />
      </svg>
    );
  }
  if (network === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.8" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  if (network === "X") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.8 5.7 22H2.5l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2zm-1.1 17.9h1.7L7.3 4H5.5l12.3 15.9z" fill="currentColor" />
      </svg>
    );
  }
  if (network === "YouTube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.3V8.7l5.8 3.3-5.8 3.3Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0 0-5ZM3 10h4v11H3zM10 10h3.8v1.5h.1a4.2 4.2 0 0 1 3.8-2.1c4.1 0 4.8 2.7 4.8 6.2V21h-4v-4.8c0-1.2 0-2.8-1.8-2.8s-2.1 1.3-2.1 2.7V21h-4z" fill="currentColor" />
    </svg>
  );
}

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
          <div className="public-social-row" role="group" aria-label="Social networks">
            {socialNetworks.map((network) => (
              <span
                key={network}
                className={`public-social-icon public-social-icon-${network.toLowerCase()}`}
                role="img"
                aria-label={network === "X" ? "X / Twitter" : network}
                title={network === "X" ? "X / Twitter" : network}
              >
                <SocialMark network={network} />
              </span>
            ))}
          </div>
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
        <div className="public-footer-bottom-bar mx-auto flex max-w-7xl flex-col items-center gap-3 px-5 py-5 text-center text-xs text-gray-400 sm:px-8 lg:flex-row lg:justify-between">
          <p>
            Copyright © {new Date().getFullYear()} Shri Balaji Transport. All
            Rights Reserved.
          </p>
          <div className="flex flex-col items-center gap-3 lg:flex-row lg:justify-end">
            <nav aria-label="Footer legal links" className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/privacy" className="transition hover:text-white">Privacy</Link>
              <Link href="/terms" className="transition hover:text-white">Terms</Link>
              <Link href="/faq" className="transition hover:text-white">FAQ</Link>
            </nav>
            <p className="text-center sm:text-left">
              Website Designed &amp; Maintained by <span className="font-semibold text-gray-300">SD Enterprises</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
