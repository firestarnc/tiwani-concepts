"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-obsidian/95 backdrop-blur-md text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <span className="w-3 h-3 bg-brass inline-block" />
          <span className="font-display text-lg sm:text-xl font-bold tracking-wider uppercase">
            Tiwani <span className="text-brass">Concepts</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-semibold uppercase tracking-widest transition-colors ${
                  isActive
                    ? "text-brass"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Direct Phone / WhatsApp + CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-brass transition-colors"
            title="Call Tiwani Concepts"
          >
            <Phone className="w-3.5 h-3.5 text-brass" />
            {COMPANY_INFO.phoneDisplay}
          </a>

          <a
            href={COMPANY_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-white/20 hover:border-brass text-white hover:text-brass text-xs font-semibold uppercase tracking-wider px-3.5 py-2.5 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-brass" />
            WhatsApp
          </a>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 bg-brass hover:bg-brass-dark text-obsidian font-semibold text-xs uppercase tracking-wider px-4 py-2.5 transition-colors"
          >
            Inquire
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 text-gray-200 hover:text-brass"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-obsidian border-t border-white/10 px-4 py-6 space-y-4">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold uppercase tracking-wider text-gray-200 hover:text-brass py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider py-3"
            >
              <Phone className="w-4 h-4 text-brass" />
              Call {COMPANY_INFO.phoneDisplay}
            </a>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-brass text-obsidian text-xs font-semibold uppercase tracking-wider py-3"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}