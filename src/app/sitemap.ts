import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { FALLBACK_PROJECTS } from "@/lib/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://tiwaniconcepts.com";

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const projectMap = new Map<string, Date>();

  // Ensure canonical fallback projects (such as avo-residences-oniru) are always indexed
  for (const project of FALLBACK_PROJECTS) {
    projectMap.set(project.slug, new Date());
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data: projects } = await supabase
      .from("projects")
      .select("slug, updated_at");

    for (const project of projects ?? []) {
      projectMap.set(
        project.slug,
        project.updated_at ? new Date(project.updated_at) : new Date()
      );
    }
  }

  const projectRoutes: MetadataRoute.Sitemap = Array.from(
    projectMap.entries()
  ).map(([slug, lastModified]) => ({
    url: `${baseUrl}/projects/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}