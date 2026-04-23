import type { MetadataRoute } from "next";
import { pages, siteUrl } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteUrl();
  const now = new Date();

  return pages.map((page) => ({
    url: new URL(page.path, baseUrl).toString(),
    lastModified: now,
    changeFrequency: page.path === "/" ? "weekly" : "monthly",
    priority: page.path === "/" ? 1 : 0.7
  }));
}
