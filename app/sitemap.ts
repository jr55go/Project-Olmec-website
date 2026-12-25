import type { MetadataRoute } from "next";
import { io } from "next/cache";
import { fallbackSnapshot, loadContent } from "@/lib/content/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await io();
  const content = await loadContent().catch(() => fallbackSnapshot());
  const staticRoutes = [
    "",
    "/builds",
    "/research",
    "/intelligence",
    "/about",
    "/archive",
    "/contact",
    "/privacy",
    "/terms",
    "/credits",
  ].map((path) => ({
    url: path || "/",
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  return [
    ...staticRoutes,
    ...content.builds.map((build) => ({
      url: `/builds/${build.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...content.research.map((entry) => ({
      url: `/research/${entry.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...content.archive.map((entry) => ({
      url: `/archive/${entry.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
