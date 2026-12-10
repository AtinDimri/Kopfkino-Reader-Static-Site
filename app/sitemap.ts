import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Prerendered at build time; required for `output: export` (GitHub Pages).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE.url, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.9 },
    { url: `${SITE.url}/delete-account`, lastModified, changeFrequency: "yearly", priority: 0.9 },
    { url: `${SITE.url}/contact`, lastModified, changeFrequency: "yearly", priority: 0.6 },
  ];
}
