import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Prerendered at build time; required for `output: export` (GitHub Pages).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
