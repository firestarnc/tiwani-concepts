import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllProjects } from "@/lib/projects";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import ArchitecturalReveal from "@/components/motion/ArchitecturalReveal";

export const metadata: Metadata = {
  title: "Project Portfolio",
  description:
    "Explore completed and ongoing residential builds, structural renovations, and commercial fit-outs executed by Tiwani Concepts.",
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div className="bg-stone text-obsidian">
      {/* Portfolio Header */}
      <section className="bg-obsidian text-white border-b border-white/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-brass">
              Verified Track Record
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 max-w-3xl">
              Construction & Real Estate Project Portfolio
            </h1>
            <p className="mt-4 text-base text-gray-300 max-w-2xl leading-relaxed">
              Filter across residential developments, structural remodels,
              commercial fit-outs, and active sites managed by Tiwani Concepts.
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
              Have a Plot or Architectural Drawing?
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
              Discuss Your Upcoming Build With Our Team
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-brass hover:bg-brass-dark text-obsidian font-semibold text-xs uppercase tracking-wider px-6 py-4 transition-colors shrink-0"
          >
            Request Site Assessment
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}