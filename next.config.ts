import type { NextConfig } from "next";

/**
 * Two deployment targets are supported from one codebase:
 *
 *  • Vercel (default)      — a normal Next.js build, served at the domain root.
 *  • GitHub Pages          — set STATIC_EXPORT=true to emit a fully static
 *                            `out/` directory, plus NEXT_PUBLIC_BASE_PATH when
 *                            the site is served from a project subpath such as
 *                            /Kopfkino-Reader-Static-Site.
 *
 * Both are driven by environment variables so neither target needs a code edit.
 */
const staticExport = process.env.STATIC_EXPORT === "true";
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Required for static hosts: emits /privacy/index.html rather than
  // /privacy.html, so direct access and refresh work without rewrite rules.
  ...(staticExport ? { output: "export" as const, trailingSlash: true } : {}),
  ...(basePath ? { basePath } : {}),
  images: { unoptimized: true },
};

export default nextConfig;
