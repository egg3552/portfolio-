import type { MetadataRoute } from "next";
import { guides } from "@/data/guides";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { OG_IMAGE, SITE_LAST_UPDATED, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}/`),
    lastModified: service.updatedAt,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const solutionRoutes: MetadataRoute.Sitemap = solutions.map((solution) => ({
    url: absoluteUrl(`/solutions/${solution.slug}/`),
    lastModified: solution.updatedAt,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: absoluteUrl(`/work/${project.slug}/`),
    lastModified: project.updatedAt,
    changeFrequency: "monthly",
    priority: 0.8,
    images: [...new Set([
      absoluteUrl(project.desktopImage),
      absoluteUrl(project.mobileImage),
    ])],
  }));

  const guideRoutes: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: absoluteUrl(`/guides/${guide.slug}/`),
    lastModified: guide.updatedAt,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const toolRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/tools/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/tools/app-cost-calculator/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/tools/app-launch-checklist/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/tools/software-roi-calculator/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/tools/saas-vs-custom-calculator/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/tools/app-store-rejection-checker/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/tools/mvp-timeline-estimator/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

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
      url: absoluteUrl("/solutions/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...solutionRoutes,
    {
      url: absoluteUrl("/work/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projectRoutes,
    ...toolRoutes,
    {
      url: absoluteUrl("/guides/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...guideRoutes,
  ];
}
