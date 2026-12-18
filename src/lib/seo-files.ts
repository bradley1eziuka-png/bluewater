// Production-domain-aware indexing rules, shared by the server entry (robots.txt, sitemap.xml,
// X-Robots-Tag) and the page head. Only the configured production host is indexable; localhost,
// Vercel preview/alias hosts (*.vercel.app), and every other host stay noindex.
import { siteConfig } from "@/config";
import { AREA_CITIES } from "./service-areas-data";
import { SERVICE_LIST } from "./services-data";

const origin = siteConfig.seo.siteUrl.replace(/\/+$/, "");

export const PRODUCTION_ORIGIN = origin;
export const PRODUCTION_HOST = origin ? new URL(origin).host.toLowerCase() : "";

export function isProductionHost(host: string | null | undefined): boolean {
  if (!PRODUCTION_HOST || !host) return false;
  return host.split(",")[0]!.trim().toLowerCase() === PRODUCTION_HOST;
}

// Every approved indexable route (canonical paths, no fragments or query strings).
export function indexablePaths(): string[] {
  return [
    "/",
    "/our-work",
    ...SERVICE_LIST.map((s) => s.path),
    "/service-areas",
    ...AREA_CITIES.filter((c) => c.indexable).map((c) => c.path),
  ];
}

export function sitemapXml(): string {
  const urls = indexablePaths()
    .map((p) => `  <url><loc>${origin}${p === "/" ? "/" : p}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function robotsTxt(host: string | null | undefined): string {
  return isProductionHost(host)
    ? `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n";
}
