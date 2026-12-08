import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Camera,
  FileCheck2,
  ShieldCheck,
  Globe,
} from "lucide-react";
import ArchitecturalReveal from "@/components/motion/ArchitecturalReveal";

export const metadata: Metadata = {
  title: "About & Standards",
  description:
    "Discover Tiwani Concepts' construction standards, milestone reporting workflow, and service-area operating model for local and global clients.",
};

const standardsPillars = [
  {
    icon: FileCheck2,
    title: "Clear Scope & Specification Discipline",
    description:
      "Every build starts with defined deliverables, material standards, and transparent project phases so expectations stay aligned from day one.",
  },
  {
    icon: ShieldCheck,
    title: "Structural & Finishing Quality",
    description:
      "We prioritize durable structural execution, reliable mechanical and electrical systems, and clean interior and exterior finishes built to hold value.",
  },
  {
    icon: Camera,
    title: "Stage-by-Stage Milestone Reporting",
    description:
      "Clients receive structured progress updates and visual documentation across key construction stages—making it easy to track work remotely or on-site.",
  },
  {
    icon: Globe,
    title: "Global Discovery, Local Execution",
    description:
      "Built for clients searching from anywhere in the world who want a verifiable, responsive project showcase without relying on word-of-mouth alone.",
  },
];

const milestoneWorkflow = [
  {
    phase: "01",
    title: "Brief & Feasibility Review",
    summary:
      "We review your project goals, property corridor, timeline, and desired build or renovation scope.",
  },
  {
    phase: "02",
    title: "Mobilization & Substructure",
    summary:
      "Site preparation, foundation engineering, and initial structural milestones are executed and logged.",
  },
  {
    phase: "03",
    title: "Superstructure & Services",
    summary:
      "Framing, slabs, roofing, plumbing, electrical conduits, and core building systems move forward with stage checks.",
  },
  {
    phase: "04",
    title: "Finishing & Handover",
    summary:
      "Interior and exterior finishes, fixtures, and final walkthrough checks are completed before handover.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-stone text-obsidian">
      {/* 1. Hero Header */}
      <section className="relative bg-obsidian text-white overflow-hidden border-b border-white/10 py-20 md:py-28">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-brass">
              About Tiwani Concepts
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-2 max-w-4xl leading-tight">
              Built on Accountability,{" "}
              <span className="text-brass">Visible Progress</span> & Craft
            </h1>
            <p className="mt-5 text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed">
              Tiwani Concepts exists so prospective clients and real estate
              partners can inspect real project work directly, verify build
              standards clearly, and engage with confidence from anywhere in the
              world.
            </p>
          </ArchitecturalReveal>
        </div>
      </section>

      {/* 2. Standards & Capabilities */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ArchitecturalReveal>
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
              Our Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian mt-2">
              How We Approach Every Development
            </h2>
          </div>
        </ArchitecturalReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {standardsPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <ArchitecturalReveal key={pillar.title} delay={index * 0.08}>
                <div className="bg-white border border-sand p-7 h-full">
                  <div className="w-11 h-11 bg-obsidian text-brass flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-obsidian">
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
              <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
                Milestone Reporting
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian mt-2">
                Clear Visibility at Every Stage
              </h2>
              <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                Whether you are visiting active corridors in person or
                following a build from abroad, our milestone reporting keeps
                progress structured and easy to review.
              </p>
            </div>
          </ArchitecturalReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestoneWorkflow.map((item, index) => (
              <ArchitecturalReveal key={item.phase} delay={index * 0.08}>
                <div className="bg-white border border-sand p-6 h-full">
                  <span className="font-display text-sm font-bold text-brass-dark">
                    MILESTONE {item.phase}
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

      {/* 4. Service-Area Operating Model (Zero Street Address) */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-sand p-8 sm:p-12">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
              Service-Area Model
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-obsidian">
              Built for On-Site & Remote Clients Without Public Storefront Clutter
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Tiwani Concepts operates as a service-area real estate and
              construction team rather than a public walk-in shopfront.
              Inspections and project discussions are scheduled directly around
              project corridors, client sites, or virtual consultations—keeping
              private residential details strictly off public listings.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-3.5 text-sm text-gray-700 bg-stone border border-sand p-6">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-brass-dark shrink-0 mt-0.5" />
              <span>Service-area coverage with no exposed home street address</span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-brass-dark shrink-0 mt-0.5" />
              <span>Discoverable online globally via tiwaniconcepts.com</span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-brass-dark shrink-0 mt-0.5" />
              <span>Direct consultation scheduling via our contact desk</span>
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
              Explore Our Active Project or Request a Consultation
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
              Contact Us
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}