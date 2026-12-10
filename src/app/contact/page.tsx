import type { Metadata } from "next";
import {
  Mail,
  Phone,
  MessageCircle,
  Globe,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";
import ConsultationForm from "@/components/forms/ConsultationForm";
import ArchitecturalReveal from "@/components/motion/ArchitecturalReveal";

export const metadata: Metadata = {
  title: "Contact & Consultations",
  description:
    "Connect with Tiwani Concepts via phone, WhatsApp (0802 835 5738), or inquiry form for building construction, procurement, and property sales.",
};

export default function ContactPage() {
  return (
    <div className="bg-stone text-obsidian">
      {/* Header with R2 Cover */}
      <section className="relative bg-obsidian text-white border-b border-white/10 py-20 overflow-hidden">
        <img
          src={`${process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.replace(/\/$/, "")}/tiwani_images/7.jpg`}
          alt="Tiwani Concepts Consultations"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/85 to-obsidian/70"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-brass">
              Direct Engagement
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
              Start a Conversation With Tiwani Concepts
            </h1>
            <p className="mt-4 text-base text-gray-200 max-w-2xl leading-relaxed">
              Whether you are inquiring about AVO Residences, building
              construction, material procurement, or property sales, reach out
              by phone, WhatsApp, or the inquiry form below.
            </p>
          </ArchitecturalReveal>
        </div>
      </section>

      {/* Form + Service-Area Details (Zero Street Address) */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-sand p-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
                How We Operate
              </p>
              <h2 className="font-display text-xl font-bold text-obsidian">
                Service-Area Delivery Model
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Tiwani Concepts operates across the real estate value chain—building
                construction, procurement, and property sales—as a service-area
                team rather than a public walk-in storefront. Inspections and
                consultations are scheduled directly by appointment.
              </p>

              <div className="space-y-4 pt-2 border-t border-sand text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-brass-dark shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-obsidian">Phone</p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="text-gray-600 hover:text-obsidian font-medium"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-brass-dark shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-obsidian">WhatsApp</p>
                    <a
                      href={COMPANY_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-obsidian font-medium"
                    >
                      Chat on WhatsApp ({COMPANY_INFO.phoneDisplay})
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-brass-dark shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-obsidian">Email</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-gray-600 hover:text-obsidian"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-brass-dark shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-obsidian">Coverage</p>
                    <p className="text-gray-600">
                      Lagos & Nigeria project sites, plus remote coordination for
                      global clients
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-brass-dark shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-obsidian">Response Window</p>
                    <p className="text-gray-600">
                      Within 24 hours on business days
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-brass-dark shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-obsidian">Privacy First</p>
                    <p className="text-gray-600">
                      Private residential addresses are never published on this
                      site, and client project details remain confidential.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}