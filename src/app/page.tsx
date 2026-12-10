import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  PackageCheck,
  KeyRound,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Ruler,
} from "lucide-react";
import { getAllProjects } from "@/lib/projects";
import ArchitecturalReveal from "@/components/motion/ArchitecturalReveal";

const R2_BASE =
  process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.replace(/\/$/, "") ||
  "https://pub-xxxxxxxxxxxxxxxx.r2.dev";

const services = [
  {
    icon: Building2,
    title: "Building Construction",
    description:
      "Ground-up execution of residential and commercial structures, structural upgrades, and turnkey builds delivered to strict engineering standards.",
  },
  {
    icon: PackageCheck,
    title: "Procurement",
    description:
      "Strategic sourcing and supply of certified construction materials, MEP fittings, and architectural finishes for disciplined cost and quality control.",
  },
  {
    icon: KeyRound,
    title: "Property Sales",
    description:
      "Direct residential property sales and investment advisory—connecting buyers with curated developments such as AVO Residences in Oniru, Victoria Island.",
  },
  {
    icon: ShieldCheck,
    title: "Turnkey Milestone Delivery",
    description:
      "End-to-end site supervision, milestone transparency, and stage-by-stage progress reporting for local and global clients.",
  },
];

const deliveryStandards = [
  {
    step: "01",
    title: "Site Assessment & Scope",
    detail:
      "Detailed site evaluation, architectural review, and clear scope definition before mobilization.",
  },
  {
    step: "02",
    title: "Procurement & Execution",
    detail:
      "Certified material sourcing, reinforced structural engineering, and stage-by-stage quality inspections.",
  },
  {
    step: "03",
    title: "Milestone Reporting",
    detail:
      "Photo and progress documentation at every construction stage—ideal for clients following from anywhere.",
  },
  {
    step: "04",
    title: "Handover & Closing",
    detail:
      "Thorough finishing checks, building systems verification, and smooth project or property handover.",
  },
];

export default async function HomePage() {
  const projects = await getAllProjects();
  const featured = projects.filter((p) => p.featured);
  const displayedProjects = featured.length > 0 ? featured : projects;

  const gridClasses =
    displayedProjects.length === 1
      ? "grid-cols-1 max-w-2xl mx-auto"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <div className="bg-stone text-obsidian">
      {/* 1. HERO SECTION WITH AMBIENT R2 VIDEO & FALLBACK POSTER */}
      <section className="relative bg-obsidian text-white overflow-hidden border-b border-white/10">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={`${R2_BASE}/tiwani_images/2.jpg`}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        >
          <source src={`${R2_BASE}/tiwani_vidoes/video1.webm`} type="video/webm" /> </video>  {/* Dark Architectural Readability Overlay */} <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/80 to-obsidian/65" />  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32"> <ArchitecturalReveal> <div className="inline-flex items-center gap-2 border border-brass/40 bg-obsidian/70 backdrop-blur-sm px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-brass mb-6"> <span className="w-2 h-2 bg-brass inline-block" /> Real Estate Value Chain </div>  <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] max-w-4xl"> Precision Built.{" "} <span className="text-brass">Engineered to Endure.</span> </h1>  <p className="mt-6 text-base sm:text-lg text-gray-200 max-w-2xl leading-relaxed"> Tiwani Concepts operates across the real estate value chain—uniting{" "} <strong className="text-white">building construction</strong>,{" "} <strong className="text-white">procurement</strong>, and{" "} <strong className="text-white">property sales</strong> with transparent execution for clients in Nigeria and around the globe. </p>  <div className="mt-10 flex flex-col sm:flex-row gap-4"> <Link href="/projects" className="inline-flex items-center justify-center gap-2 bg-brass hover:bg-brass-dark text-obsidian font-semibold px-7 py-4 text-sm uppercase tracking-wider transition-colors" > View Active Project <ArrowUpRight className="w-4 h-4" /> </Link> <Link href="/contact" className="inline-flex items-center justify-center gap-2 border border-white/30 bg-obsidian/40 backdrop-blur-sm hover:border-brass text-white hover:text-brass font-semibold px-7 py-4 text-sm uppercase tracking-wider transition-colors" > Request a Consultation </Link> </div> </ArchitecturalReveal>  <ArchitecturalReveal delay={0.15}> <div className="mt-16 pt-10 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-8"> <div> <p className="font-display text-3xl font-bold text-brass"> 100\% </p> <p className="text-xs uppercase tracking-wider text-gray-300 mt-1"> Milestone Documentation </p> </div> <div> <p className="font-display text-3xl font-bold text-white"> End-to-End </p> <p className="text-xs uppercase tracking-wider text-gray-300 mt-1"> Build • Procure • Sell </p> </div> <div> <p className="font-display text-3xl font-bold text-white"> Global Reach </p> <p className="text-xs uppercase tracking-wider text-gray-300 mt-1"> Discoverable Worldwide </p> </div> <div> <p className="font-display text-3xl font-bold text-brass"> 24 Hrs </p> <p className="text-xs uppercase tracking-wider text-gray-300 mt-1"> Consultation Response </p> </div> </div> </ArchitecturalReveal> </div> </section>  {/* 2. FEATURED PROJECT SHOWCASE (AVO Residences) */} <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> <ArchitecturalReveal> <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"> <div> <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark"> Current Development </p> <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian mt-2"> Featured Project Showcase </h2> </div> <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-obsidian hover:text-brass-dark transition-colors" > View All Projects <ArrowUpRight className="w-4 h-4" /> </Link> </div> </ArchitecturalReveal>  <div className={`grid ${gridClasses} gap-8`}>
          {displayedProjects.map((project, index) => (
            <ArchitecturalReveal key={project.slug} delay={index * 0.1}>
              <article className="group bg-white border border-sand flex flex-col h-full transition-shadow hover:shadow-xl">
                <div className="relative h-64 bg-charcoal overflow-hidden flex flex-col justify-between p-5 text-white">
                  {project.cover_image_url ? (
                    <img
                      src={project.cover_image_url}
                      alt={`${project.title} —${project.location}`}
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
                        {project.area_sqm} m² Site
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {project.specs_summary && (
                      <p className="text-xs font-medium text-slate-muted mb-2">
                        {project.specs_summary}
                      </p>
                    )}
                    <h3 className="font-display text-2xl font-bold text-obsidian group-hover:text-brass-dark transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-sand">
                    <Link
                      href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-obsidian group-hover:text-brass-dark transition-colors" > Explore AVO Residences Specifications <ArrowUpRight className="w-4 h-4" /> </Link> </div> </div> </article> </ArchitecturalReveal> ))} </div> </section>  {/* 3. CORE CAPABILITIES */} <section className="py-20 bg-sand/60 border-y border-sand"> <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> <ArchitecturalReveal> <div className="max-w-2xl mb-14"> <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark"> Real Estate Value Chain </p> <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian mt-2"> Building Construction, Procurement & Property Sales </h2> </div> </ArchitecturalReveal>  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"> {services.map((service, index) => { const Icon = service.icon; return ( <ArchitecturalReveal key={service.title} delay={index * 0.08}> <div className="bg-white border border-sand p-7 h-full"> <div className="w-11 h-11 bg-obsidian text-brass flex items-center justify-center mb-5"> <Icon className="w-5 h-5" /> </div> <h3 className="font-display text-lg font-bold text-obsidian"> {service.title} </h3> <p className="mt-3 text-sm text-gray-600 leading-relaxed"> {service.description} </p> </div> </ArchitecturalReveal> ); })} </div> </div> </section>  {/* 4. HOW WE DELIVER */} <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> <ArchitecturalReveal> <div className="max-w-2xl mb-14"> <p className="text-xs font-semibold uppercase tracking-widest text-brass-dark"> Execution Standard </p> <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian mt-2"> Structured Delivery From Groundbreaking to Handover </h2> <p className="mt-3 text-sm sm:text-base text-gray-600"> Every milestone is documented and verified so clients can follow progress clearly from anywhere in the world. </p> </div> </ArchitecturalReveal>  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> {deliveryStandards.map((item, index) => ( <ArchitecturalReveal key={item.step} delay={index * 0.08}> <div className="border-l-2 border-brass pl-5 py-2"> <span className="font-display text-sm font-bold text-brass-dark"> PHASE {item.step} </span> <h3 className="font-display text-lg font-bold text-obsidian mt-1"> {item.title} </h3> <p className="mt-2 text-sm text-gray-600 leading-relaxed"> {item.detail} </p> </div> </ArchitecturalReveal> ))} </div> </section>  {/* 5. BOTTOM CONSULTATION CTA WITH R2 COVER BACKDROP */} <section className="relative bg-charcoal text-white border-t border-white/10 overflow-hidden"> <img src={`${R2_BASE}/tiwani_images/6.jpg`}
          alt="Tiwani Concepts Architectural Finish"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/85 to-obsidian/80"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-brass">
              Get in Touch
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              Connect With Tiwani Concepts
            </h2>
            <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
              Reach out regarding AVO Residences or to discuss upcoming
              building construction, procurement, and property sales
              opportunities.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brass" />
                Service-Area Operations (No Public Storefront)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brass" />
                Open to Inquiries Worldwide
              </span>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-brass hover:bg-brass-dark text-obsidian font-semibold px-8 py-4 text-sm uppercase tracking-wider transition-colors shrink-0"
          >
            Contact Us
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}