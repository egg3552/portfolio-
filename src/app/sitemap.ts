import type { MetadataRoute } from "next";
import { guides } from "@/data/guides";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { OG_IMAGE, SITE_LAST_UPDATED, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}/`),
    lastModified: service.updatedAt,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: absoluteUrl(`/work/${project.slug}/`),
    lastModified: project.updatedAt,
    changeFrequency: "monthly",
    priority: 0.8,
    images: [
      absoluteUrl(project.desktopImage),
      absoluteUrl(project.mobileImage),
    ],
  }));

  const guideRoutes: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: absoluteUrl(`/guides/${guide.slug}/`),
    lastModified: guide.updatedAt,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    {
      url: absoluteUrl("/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
      images: [absoluteUrl(OG_IMAGE)],
    },
    {
      url: absoluteUrl("/services/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    ...serviceRoutes,
    {
      url: absoluteUrl("/work/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projectRoutes,
    {
      url: absoluteUrl("/guides/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...guideRoutes,
  ];
}
