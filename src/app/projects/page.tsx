import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllProjects } from "@/lib/projects";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import ArchitecturalReveal from "@/components/motion/ArchitecturalReveal";

export const metadata: Metadata = {
  title: "Projects & Developments",
  description:
    "Explore residential developments, building construction, procurement, and property sales projects delivered by Tiwani Concepts, including AVO Residences in Oniru, Victoria Island.",
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div className="bg-stone text-obsidian">
      {/* Portfolio Header with R2 Cover */}
      <section className="relative bg-obsidian text-white border-b border-white/10 py-20 overflow-hidden">
        <img
          src={`${process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.replace(/\/$/, "")}/tiwani_images/4.jpg`}
          alt="Tiwani Concepts Active Developments"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/85 to-obsidian/70"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-brass">
              Active & Completed Developments
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 max-w-3xl">
              Real Estate & Construction Portfolio
            </h1>
            <p className="mt-4 text-base text-gray-200 max-w-2xl leading-relaxed">
              Explore residential developments, building construction,
              procurement, and property sales executed by Tiwani Concepts.
            </p>
          </ArchitecturalReveal>
        </div>
      </section>

      {/* Filterable Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProjectGrid projects={projects} />

        {/* Bottom CTA */}
        <div className="mt-20 bg-charcoal text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-brass font-semibold">
              Building Construction • Procurement • Property Sales
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
              Inquire About AVO Residences or an Upcoming Project
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-brass hover:bg-brass-dark text-obsidian font-semibold text-xs uppercase tracking-wider px-6 py-4 transition-colors shrink-0"
          >
            Request Consultation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}