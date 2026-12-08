import { createClient } from "@supabase/supabase-js";

export type ProjectCategory = "Residential" | "Renovation" | "Commercial" | "Ongoing";
export type ProjectStatus = "Completed" | "In Progress";

export interface ProjectMediaItem {
  id: string;
  url: string;
  caption: string | null;
  stage: "Foundation" | "Structural" | "Finishing" | "Completed";
  sort_order: number;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  location: string;
  area_sqm: number | null;
  specs_summary: string | null;
  summary: string;
  description: string;
  scope_items: string[];
  cover_image_url: string;
  featured: boolean;
  media?: ProjectMediaItem[];
}

export const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    id: "avo-residences-oniru",
    slug: "avo-residences-oniru",
    title: "AVO Residences",
    category: "Ongoing",
    status: "In Progress",
    location: "Oniru, Victoria Island, Lagos",
    area_sqm: 1441,
    specs_summary:
      "15 Residences • Ground + 6 Floors • 2-Bed, 3-Bed + BQ, 3-Bed Maisonette + BQ & 4-Bed Penthouse",
    summary:
      "Upscale 7-level residential development in Oniru, Victoria Island, Lagos offering 15 residences—including 2-bed, 3-bed + BQ, 3-bed maisonette + BQ, and a 4-bed penthouse—across a 1,441 m² site.",
    description:
      "AVO Residences is a curated development of 15 residences rising across ground plus six suspended floors in Oniru, Victoria Island, Lagos. The collection spans 162 SQM 2-bedroom apartments, 324 SQM 3-bedroom + BQ residences, 305 SQM 3-bedroom maisonettes + BQ, and a 503 m² 4-bedroom penthouse crowned by a 173 m² rooftop terrace. Residents benefit from a 37 m² gym, 24-hour power supply with dedicated transformer, 24/7 CCTV and manned security, 5-star concierge service, high-speed fibre optic connectivity, borehole and water treatment plant, fire fighting system, and 30 parking spaces with a drivers' bay, with outright and 12-month payment options available on inquiry.",
    scope_items: [
      "Ground + 6 Suspended Floors (15 Exclusive Residences on 1,441 m² Site)",
      "2-Bedroom (162 SQM), 3-Bedroom + BQ (324 SQM), 3-Bedroom Maisonette + BQ (305 SQM) & 4-Bedroom Penthouse (503 m² + 173 m² Terrace)",
      "24-Hour Power Supply, Dedicated Transformer, Borehole & Water Treatment",
      "24/7 CCTV & Manned Security, 5-Star Concierge, 37 m² Gym, Fibre Optic & 30 Parking Spaces + Drivers' Bay",
    ],
    cover_image_url: "",
    featured: true,
    media: [],
  },
];

function getPublicSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function getAllProjects(): Promise<ProjectItem[]> {
  const supabase = getPublicSupabaseClient();
  if (!supabase) return FALLBACK_PROJECTS;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    return FALLBACK_PROJECTS;
  }

  return data as ProjectItem[];
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  const supabase = getPublicSupabaseClient();

  if (supabase) {
    const { data: project, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .single();

    if (!error && project) {
      const { data: media } = await supabase
        .from("project_media")
        .select("*")
        .eq("project_id", project.id)
        .order("sort_order", { ascending: true });

      return {
        ...(project as ProjectItem),
        media: (media as ProjectMediaItem[]) ?? [],
      };
    }
  }

  return FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;
}