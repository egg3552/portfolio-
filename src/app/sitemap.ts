import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

export const dynamic = "force-static";

const SITE_URL = "https://maportfolio.dev/";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}work/${project.slug}/`,
    lastModified,
    changeFrequency: "monthly",
    priority: project.slug === "fieldflow-property-care" || project.slug === "soundsgood" ? 0.9 : 0.7,
  }));

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
