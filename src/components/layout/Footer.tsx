import Link from "next/link";
import { Mail, Globe, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-obsidian text-gray-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-brass inline-block" />
            <span className="font-display text-xl font-bold tracking-wider uppercase text-white">
              Tiwani <span className="text-brass">Concepts</span>
            </span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
            Architectural construction, residential builds, and real estate project execution delivered with transparent milestones and structural precision.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-display text-xs uppercase tracking-widest text-brass font-semibold mb-4">
            Navigation
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-white transition-colors">
                Project Portfolio
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                Our Process & Standards
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Book a Site Consultation
              </Link>
            </li>
          </ul>
        </div>

        {/* Service-Area & Direct Contact (No Private Street Address) */}
        <div className="space-y-3 text-sm">
          <h3 className="font-display text-xs uppercase tracking-widest text-brass font-semibold mb-4">
            Coverage & Inquiries
          </h3>
          <p className="flex items-start gap-2.5 text-gray-300">
            <MapPin className="w-4 h-4 text-brass shrink-0 mt-0.5" />
            <span>Service-Area Operations: Lagos, Nigeria & International Client Projects</span>
          </p>
          <p className="flex items-center gap-2.5 text-gray-300">
            <Mail className="w-4 h-4 text-brass shrink-0" />
            <a href="mailto:info@tiwaniconcepts.com" className="hover:text-white">
              info@tiwaniconcepts.com
            </a>
          </p>
          <p className="flex items-center gap-2.5 text-gray-300">
            <Globe className="w-4 h-4 text-brass shrink-0" />
            <span>tiwaniconcepts.com</span>
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-brass hover:text-white font-medium"
            >
              Schedule Project Discussion
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-gray-500">
        © 2026 Tiwani Concepts. All rights reserved.
      </div>
    </footer>
  );
}