import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  PackageCheck,
  KeyRound,
  CheckCircle2,
  Camera,
  Phone,
  MessageCircle,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";
import ArchitecturalReveal from "@/components/motion/ArchitecturalReveal";

export const metadata: Metadata = {
  title: "About & Real Estate Value Chain",
  description:
    "Tiwani Concepts specializes across the real estate value chain: building construction, procurement, and property sales.",
};

const valueChainPillars = [
  {
    icon: Building2,
    title: "Building Construction",
    description:
      "End-to-end structural execution, site engineering, renovations, and turnkey residential and commercial builds delivered to strict quality standards.",
  },
  {
    icon: PackageCheck,
    title: "Procurement",
    description:
      "Strategic sourcing and supply of certified construction materials, MEP fittings, architectural finishes, and building equipment for cost and quality control.",
  },
  {
    icon: KeyRound,
    title: "Property Sales",
    description:
      "Direct residential property sales and advisory—connecting buyers and investors with curated developments such as AVO Residences in Oniru, Victoria Island.",
  },
];

const milestoneWorkflow = [
  {
    phase: "01",
    title: "Scope & Acquisition Brief",
    summary:
      "We align on your construction brief, procurement requirements, or property purchase goals.",
  },
  {
    phase: "02",
    title: "Procurement & Mobilization",
    summary:
      "Verified materials, specifications, and site teams are mobilized with clear cost and schedule visibility.",
  },
  {
    phase: "03",
    title: "Execution & Stage Reporting",
    summary:
      "Construction and finishing milestones are documented with regular photo and progress updates.",
  },
  {
    phase: "04",
    title: "Handover & Closing",
    summary:
      "Final quality inspection, property closing documentation, and smooth handover.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-stone text-obsidian">
      {/* 1. Hero Header with R2 Architectural Cover */}
      <section className="relative bg-obsidian text-white overflow-hidden border-b border-white/10 py-20 md:py-28">
        <img
          src={`${process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.replace(/\/$/, "")}/tiwani_images/3.jpg`}
          alt="Tiwani Concepts Structural Execution"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/85 to-obsidian/70"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <div className="inline-flex items-center gap-2 border border-brass/40 bg-obsidian/70 backdrop-blur-sm px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-brass mb-5">
              End-to-End Execution
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-1 max-w-4xl leading-tight">
              Operating Across the{" "}
              <span className="text-brass">Real Estate Value Chain</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-gray-200 max-w-2xl leading-relaxed">
              Tiwani Concepts integrates{" "}
              <strong className="text-white">building construction</strong>,{" "}
              <strong className="text-white">procurement</strong>, and{" "}
              <strong className="text-white">property sales</strong>—giving
              clients and property buyers a single accountable partner from
              groundbreaking to ownership.
            </p>
          </ArchitecturalReveal>
        </div>
      </section>

      {/* 2. The Three Value Chain Pillars */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ArchitecturalReveal>
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
              Core Specialization
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian mt-2">
              Three Pillars of the Real Estate Value Chain
            </h2>
          </div>
        </ArchitecturalReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {valueChainPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <ArchitecturalReveal key={pillar.title} delay={index * 0.08}>
                <div className="bg-white border border-sand p-8 h-full">
                  <div className="w-12 h-12 bg-obsidian text-brass flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-obsidian">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </ArchitecturalReveal>
            );
          })}
        </div>
      </section>

      {/* 3. Milestone Reporting Workflow */}
      <section className="py-20 bg-sand/60 border-y border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <div className="max-w-2xl mb-14">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brass-dark">
                <Camera className="w-4 h-4" />
                Milestone Reporting
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian mt-2">
                Transparent Progress From Start to Handover
              </h2>
              <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                Every stage of construction, material procurement, and property
                delivery is documented clearly so local and international
                clients stay informed at every step.
              </p>
            </div>
          </ArchitecturalReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestoneWorkflow.map((item, index) => (
              <ArchitecturalReveal key={item.phase} delay={index * 0.08}>
                <div className="bg-white border border-sand p-6 h-full">
                  <span className="font-display text-sm font-bold text-brass-dark">
                    STAGE {item.phase}
                  </span>
                  <h3 className="font-display text-lg font-bold text-obsidian mt-1">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-gray-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Service-Area Model & Direct Phone/WhatsApp */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-sand p-8 sm:p-12">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
              Service-Area Operations
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-obsidian">
              Direct Access Without Public Storefront Clutter
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Tiwani Concepts operates as a service-area real estate and
              construction firm. Site inspections, procurement consultations,
              and property viewings are scheduled directly by appointment—never
              exposing private residential addresses online.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 bg-obsidian text-white hover:text-brass text-xs font-semibold uppercase tracking-wider px-5 py-3 transition-colors"
              >
                <Phone className="w-4 h-4 text-brass" />
                Call {COMPANY_INFO.phoneDisplay}
              </a>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brass hover:bg-brass-dark text-obsidian text-xs font-semibold uppercase tracking-wider px-5 py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3.5 text-sm text-gray-700 bg-stone border border-sand p-6">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-brass-dark shrink-0 mt-0.5" />
              <span>
                Building Construction, Procurement & Property Sales
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-brass-dark shrink-0 mt-0.5" />
              <span>
                Stage-by-stage milestone documentation for local & global clients
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-brass-dark shrink-0 mt-0.5" />
              <span>
                Service-area coverage with no exposed private street address
              </span>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 bg-charcoal text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brass">
              Next Step
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
              Explore AVO Residences or Discuss Your Project
            </h2>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-white/25 hover:border-brass text-white hover:text-brass font-semibold text-xs uppercase tracking-wider px-6 py-4 transition-colors"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-brass hover:bg-brass-dark text-obsidian font-semibold text-xs uppercase tracking-wider px-6 py-4 transition-colors"
            >
              Contact Desk
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}