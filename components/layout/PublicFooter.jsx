import Link from "next/link";
import BrandLogo from "@/components/brand/BrandLogo";

const serviceLinks = [
  ["All Services", "/services"],
  ["Full Truck Load", "/services#full-truck-load"],
  ["Part Truck Load", "/services#part-truck-load"],
  ["Express Cargo", "/services#express-delivery"],
  ["Warehousing", "/services#warehousing"],
];

const quickLinks = [
  ["Track Shipment", "/track"],
  ["Contact Us", "/contact"],
  ["Our Services", "/services"],
  ["About Us", "/about"],
  ["Coverage Area", "/coverage"],
  ["ERP Login", "/login"],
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
            <p>
              Plot No. 89/90, Industrial Area Phase-1, Panchkula, Haryana -
              134113
            </p>
            <p>
              <a
                className="transition hover:text-white"
                href="tel:+919056762686"
              >
                +91 9056762686
              </a>
            </p>
            <p>
              <a
                className="break-all transition hover:text-white"
                href="mailto:info@shribalajitransport.com"
              >
                info@shribalajitransport.com
              </a>
            </p>
            <p>24x7 Customer Support</p>
          </address>
        </div>
      </div>

      <div className="border-t border-gray-700">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-5 py-5 text-center text-xs text-gray-400 sm:px-8 lg:flex-row lg:justify-between">
          <p>
            Copyright © {new Date().getFullYear()} Shri Balaji Transport. All
            Rights Reserved.
          </p>
          <p>Made in IN with ❤️</p>
          <p>Website Designed &amp; Maintained By SD Enterprises</p>
        </div>
      </div>
    </footer>
  );
}
