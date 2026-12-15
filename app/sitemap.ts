import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const pages: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/work", priority: 0.9 },
  { path: "/about", priority: 0.7 },
  { path: "/resume", priority: 0.6 },
  { path: "/ai", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
