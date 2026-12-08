"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MapPin, Ruler } from "lucide-react";
import type { ProjectItem } from "@/lib/projects";

const CATEGORIES = ["All", "Residential", "Renovation", "Commercial", "Ongoing"] as const;

export default function ProjectGrid({ projects }: { projects: ProjectItem[] }) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div>
      {/* MC&T-Style Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-sand">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  isActive
                    ? "bg-obsidian text-brass border border-obsidian"
                    : "bg-white text-obsidian border border-sand hover:border-obsidian"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="text-xs uppercase tracking-wider text-slate-muted font-medium">
          Showing {filteredProjects.length}{" "}
          {filteredProjects.length === 1 ? "Project" : "Projects"}
        </p>
      </div>

      {/* Filtered Cards */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              key={project.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="group bg-white border border-sand flex flex-col h-full transition-shadow hover:shadow-xl"
            >
              {/* Cover Image or Architectural Blueprint Frame */}
              <div className="relative h-60 bg-charcoal overflow-hidden flex flex-col justify-between p-5 text-white">
                {project.cover_image_url ? (
                  <img
                    src={project.cover_image_url}
                    alt={`${project.title} — ${project.location}`}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-15"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #C59B48 1px, transparent 1px), linear-gradient(to bottom, #C59B48 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                  />
                )}

                {project.cover_image_url && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/25 to-obsidian/45"
                  />
                )}

                <div className="relative flex items-center justify-between gap-2">
                  <span className="bg-obsidian/90 border border-white/15 px-3 py-1 text-xs font-medium uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span
                    className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                      project.status === "Completed"
                        ? "bg-brass text-obsidian"
                        : "bg-white/20 backdrop-blur-sm text-white"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="relative flex items-center justify-between text-xs text-gray-200 border-t border-white/20 pt-3">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-brass" />
                    {project.location}
                  </span>
                  {project.area_sqm && (
                    <span className="inline-flex items-center gap-1.5 font-medium text-white">
                      <Ruler className="w-3.5 h-3.5 text-brass" />
                      {project.area_sqm} SQM
                    </span>
                  )}
                </div>
              </div>

              {/* Spec Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {project.specs_summary && (
                    <p className="text-xs font-medium text-slate-muted mb-2">
                      {project.specs_summary}
                    </p>
                  )}
                  <h2 className="font-display text-xl font-bold text-obsidian group-hover:text-brass-dark transition-colors">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h2>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-sand">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-obsidian group-hover:text-brass-dark transition-colors"
                  >
                    Inspect Project Case Study
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}