"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import BrandLogo from "@/components/brand/BrandLogo";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Coverage", href: "/coverage" },
  { label: "Network", href: "/network" },
  { label: "Fleet", href: "/fleet" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Track", href: "/track" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 text-[#0B1F3A] shadow-sm backdrop-blur-md transition-all duration-300">
      <nav
        aria-label="Public navigation"
        className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          aria-label="Shri Balaji Transport home"
          className="shrink-0"
          onClick={() => setMenuOpen(false)}
        >
          <BrandLogo inverted={false} height={44} />
        </Link>

          <div className="hidden items-center gap-3 lg:flex xl:gap-4">
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="text-sm font-semibold text-[#0B1F3A] transition hover:text-[#DC2626]"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/contact"
              className="rounded-lg px-4 py-2.5 text-sm font-bold text-[#0B1F3A] transition hover:text-[#DC2626]"
            >
              Get a Quote
            </Link>
            <Link
              href="/login"
              className="rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 focus:ring-offset-white"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="rounded-lg border border-[#0B1F3A]/20 px-4 py-2.5 text-sm font-bold text-[#0B1F3A] transition hover:bg-[#0B1F3A] hover:text-white"
            >
              Sign Up
            </Link>
          </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="public-mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-[#0B1F3A] transition hover:bg-gray-100 lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {menuOpen && (
        <div id="public-mobile-navigation" className="border-t border-gray-200 bg-white px-4 pb-5 pt-2 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col">
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-[#0B1F3A] transition hover:bg-gray-100 hover:text-[#DC2626]"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-lg px-3 py-3 text-center text-sm font-bold text-[#DC2626] transition hover:bg-gray-100"
            >
              Get a Quote
            </Link>
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-lg bg-[#DC2626] px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-red-700"
            >
              Login
            </Link>
            <Link
              href="/signup"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-lg border border-[#0B1F3A]/20 px-4 py-3 text-center text-sm font-bold text-[#0B1F3A] transition hover:bg-gray-100"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
