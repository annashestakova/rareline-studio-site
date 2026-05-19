import type { MetadataRoute } from "next";
import { brand } from "@/data/site";

const routes = [
  "",
  "/services",
  "/premium-websites",
  "/website-with-ai",
  "/vibe-concepts",
  "/cases",
  "/pricing",
  "/brief",
  "/labs",
  "/about",
  "/blog",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return routes.map((route) => ({
    url: `${brand.siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.75,
  }));
}
