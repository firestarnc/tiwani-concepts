import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Ruler,
  Layers,
  Activity,
} from "lucide-react";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} (${project.location})`,
    description: project.summary,
    alternates: {
      canonical: `https://tiwaniconcepts.com/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Tiwani Concepts`,
      description: project.summary,
      url: `https://tiwaniconcepts.com/projects/${project.slug}`,
      images: project.cover_image_url ? [project.cover_image_url] : undefined,
    },
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    creator: {
      "@type": "Organization",
      name: "Tiwani Concepts",
      url: "https://tiwaniconcepts.com",
    },
    locationCreated: {
      "@type": "Place",
      name: project.location,
    },
  };

  return (
    <>
      {/* Top Dark Header */}
      <section className="bg-obsidian text-white border-b border-white/10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-gray-300 hover:text-brass transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brass">
              {project.category}
            </span>
            <span
              className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                project.status === "Completed"
                  ? "bg-brass text-obsidian"
                  : "bg-white/15 text-white"
              }`}
            >
              {project.status}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold max-w-4xl leading-tight">
            {project.title}
          </h1>

          {project.specs_summary && (
            <p className="mt-4 text-base sm:text-lg text-gray-300">
              {project.specs_summary}
            </p>
          )}

          {/* Specification Strip */}
          <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brass shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Corridor / Region
                </p>
                <p className="font-semibold text-white mt-0.5">
                  {project.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Ruler className="w-5 h-5 text-brass shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Total Built Area
                </p>
                <p className="font-semibold text-white mt-0.5">
                  {project.area_sqm ? `${project.area_sqm} SQM` : "Custom Scope"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Layers className="w-5 h-5 text-brass shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Sector
                </p>
                <p className="font-semibold text-white mt-0.5">
                  {project.category}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Activity className="w-5 h-5 text-brass shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Delivery Status
                </p>
                <p className="font-semibold text-white mt-0.5">
                  {project.status}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Case Study Body */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {project.cover_image_url && (
          <div className="mb-14 border border-sand bg-charcoal overflow-hidden">
            <img
              src={project.cover_image_url}
              alt={`${project.title} — ${project.location}`}
              className="w-full max-h-[560px] object-cover"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
                Project Overview
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-obsidian mt-2">
                Engineering & Execution Brief
              </h2>
              <p className="mt-4 text-base text-gray-700 leading-relaxed whitespace-pre-line">
                {project.description}
              </p>
            </div>

            {project.media && project.media.length > 0 && (
              <div className="pt-6 border-t border-sand space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
                    Site Documentation
                  </p>
                  <h3 className="font-display text-xl font-bold text-obsidian mt-1">
                    Construction Stages & Progress Views
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.media.map((item) => (
                    <figure
                      key={item.id}
                      className="bg-white border border-sand overflow-hidden"
                    >
                      <img
                        src={item.url}
                        alt={item.caption || `${project.title} — ${item.stage}`}
                        className="w-full h-56 object-cover"
                      />
                      <figcaption className="p-4 flex items-center justify-between gap-2 text-xs">
                        <span className="text-gray-700">
                          {item.caption || project.title}
                        </span>
                        <span className="bg-stone border border-sand px-2.5 py-1 font-semibold uppercase tracking-wider text-obsidian shrink-0">
                          {item.stage}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            {project.scope_items && project.scope_items.length > 0 && (
              <div className="bg-white border border-sand p-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark">
                  Deliverables
                </p>
                <h3 className="font-display text-xl font-bold text-obsidian mt-1 mb-5">
                  Scope of Execution
                </h3>
                <ul className="space-y-3.5 text-sm text-gray-700">
                  {project.scope_items.map((scope) => (
                    <li key={scope} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-brass-dark shrink-0 mt-0.5" />
                      <span>{scope}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-obsidian text-white p-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-brass">
                Inquire About {project.title}
              </p>
              <h3 className="font-display text-xl font-bold">
                Request Project Details or Similar Build Estimate
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Reference <strong>{project.title}</strong> in your inquiry to
                request unit details, site inspection scheduling, or a custom
                construction consultation.
              </p>
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 bg-brass hover:bg-brass-dark text-obsidian font-semibold text-xs uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                Request Consultation
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}

export default function ProjectDetailPage({ params }: PageProps) {
  return (
    <article className="bg-stone text-obsidian min-h-screen">
      <Suspense
        fallback={
          <div className="bg-obsidian text-white py-24 px-4 text-center text-sm text-gray-400">
            Loading project specification...
          </div>
        }
      >
        <ProjectDetailContent params={params} />
      </Suspense>
    </article>
  );
}