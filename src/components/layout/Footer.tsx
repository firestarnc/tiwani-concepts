import Link from "next/link";
import { Phone, MessageCircle, Mail, Globe } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";

export default function Footer() {
  return (
    <footer className="bg-obsidian text-gray-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand & Value Chain */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-brass inline-block" />
            <span className="font-display text-xl font-bold text-white tracking-wider uppercase">
              Tiwani <span className="text-brass">Concepts</span>
            </span>
          </div>
          <p className="text-sm text-gray-400 max-w-md leading-relaxed">
            Established in {COMPANY_INFO.established}, Tiwani Concepts operates
            across the real estate value chain—delivering building
            construction, strategic procurement, and property sales with
            transparent milestone documentation.
          </p>
          <p className="text-xs uppercase tracking-widest text-brass font-semibold">
            Building Construction • Procurement • Property Sales
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h3 className="font-display text-xs font-bold uppercase tracking-widest text-white">
            Navigation
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-brass transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-brass transition-colors">
                Projects (AVO Residences)
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-brass transition-colors">
                About & Value Chain
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-brass transition-colors">
                Contact & Inquiries
              </Link>
            </li>
          </ul>
        </div>

        {/* Direct Contact (No Street Address) */}
        <div className="space-y-3">
          <h3 className="font-display text-xs font-bold uppercase tracking-widest text-white">
            Direct Desk
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 hover:text-brass transition-colors"
              >
                <Phone className="w-4 h-4 text-brass shrink-0" />
                {COMPANY_INFO.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-brass transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-brass shrink-0" />
                WhatsApp: {COMPANY_INFO.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-2 hover:text-brass transition-colors"
              >
                <Mail className="w-4 h-4 text-brass shrink-0" />
                {COMPANY_INFO.email}
              </a>
            </li>
            <li className="inline-flex items-start gap-2 text-xs text-gray-400 pt-1">
              <Globe className="w-4 h-4 text-brass shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.serviceAreas}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} Tiwani Concepts. Established{" "}
            {COMPANY_INFO.established}. All rights reserved.
          </p>
          <p>Service-Area Real Estate & Construction Operations</p>
        </div>
      </div>
    </footer>
  );
}