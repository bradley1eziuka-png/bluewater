// Runs before `npm run build`. Writes public/sitemap.xml and points robots.txt
// at it, but only when seo.siteUrl is set in site.config.json.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(join(root, "src/config/site.config.json"), "utf8"));
const siteUrl = (config.seo?.siteUrl ?? "").replace(/\/+$/, "");

const robotsPath = join(root, "public/robots.txt");
if (!siteUrl) {
  // No production domain yet → block indexing of previews/staging.
  writeFileSync(robotsPath, "User-agent: *\nDisallow: /\n");
  console.log("[seo] seo.siteUrl is empty — robots.txt blocks all crawlers, no sitemap.xml.");
  process.exit(0);
}

const SERVICE_PATHS = {
  kitchen: "kitchen-remodeling",
  bathroom: "bathroom-remodeling",
  windows: "window-replacement",
  siding: "siding",
  drywallTrim: "drywall-trim",
  decksFences: "decks-fences",
  roofing: "roofing",
  flooring: "flooring",
  additions: "additions-construction",
  handyman: "general-handyman-services",
  propertyMaintenance: "property-maintenance",
  concreteMasonry: "concrete-masonry",
};
const paths = ["/", ...config.services.enabled.map((k) => `/services/${SERVICE_PATHS[k]}`)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${siteUrl}${p === "/" ? "" : p}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(join(root, "public/sitemap.xml"), xml);

writeFileSync(robotsPath, `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`[seo] wrote sitemap.xml (${paths.length} URLs) for ${siteUrl}`);
