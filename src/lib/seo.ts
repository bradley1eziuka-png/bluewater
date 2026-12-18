// SEO helpers: per-page head tags (title, description, canonical, Open Graph,
// Twitter) and LocalBusiness structured data, all driven by site.config.json.
import { DEFAULT_CONTENT } from "@/config/defaults";
import { siteConfig } from "@/config";
import { BUSINESS_NAME, LOCATION_LABEL, LOGO, SITE_URL } from "./site-config";
import { IMAGES } from "./site-images";

const { business, seo } = siteConfig;

function absolute(pathOrUrl: string) {
  if (!pathOrUrl) return "";
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return SITE_URL ? `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}` : pathOrUrl;
}

export const HOME_TITLE =
  seo.title ||
  `Handyman & Remodeling${LOCATION_LABEL ? ` in ${LOCATION_LABEL}` : ""} | ${BUSINESS_NAME}`;
export const HOME_DESCRIPTION = seo.description || DEFAULT_CONTENT.seo.description;

export const BUSINESS_ID = `${SITE_URL}/#business`;

export const pageUrl = (path: string) => `${SITE_URL}${path === "/" ? "/" : path}`;

// Head tags for every page. The canonical is always the absolute, self-referencing production URL
// (https + preferred www host), even when the page is served from a preview host. Preview/dev hosts
// are kept out of search by the server entry (src/server.ts), not here.
export function pageHead({
  title,
  description,
  path,
  image,
  jsonLd,
  noindex,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  // Extra structured-data objects for this page (Service, BreadcrumbList, …).
  jsonLd?: Record<string, unknown>[];
  // Page exists but must stay out of search (e.g. unapproved draft location pages).
  noindex?: boolean;
}) {
  const ogImage = absolute(seo.ogImage || image || IMAGES.hero);
  const url = SITE_URL ? pageUrl(path) : "";
  return {
    scripts: (jsonLd ?? []).map((d) => ({
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", ...d }),
    })),
    meta: [
      ...(noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${BUSINESS_NAME} logo` },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: BUSINESS_NAME },
      { property: "og:locale", content: seo.locale },
      ...(url ? [{ property: "og:url", content: url }] : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
      { name: "twitter:image:alt", content: `${BUSINESS_NAME} logo` },
    ],
    links: url ? [{ rel: "canonical", href: url }] : [],
  };
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// "8:00 AM" → "08:00"
function to24h(t: string) {
  const m = t.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (m[3]!.toUpperCase() === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

// Parses config rows like { days: "Monday–Saturday", hours: "8:00 AM–5:30 PM" }.
// Rows that don't parse cleanly are skipped rather than guessed.
function openingHours() {
  const specs: Record<string, unknown>[] = [];
  for (const row of business.hours) {
    const [a, b = a] = row.days.split(/[–-]/).map((d) => d.trim());
    const from = DAYS.indexOf(a ?? "");
    const to = DAYS.indexOf(b ?? "");
    const [open, close] = row.hours.split(/[–-]/).map((t) => to24h(t));
    if (from < 0 || to < from || !open || !close) continue;
    specs.push({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAYS.slice(from, to + 1),
      opens: open,
      closes: close,
    });
  }
  return specs;
}

// schema.org HomeAndConstructionBusiness (a LocalBusiness subtype). Only confirmed
// fields are emitted: no street address, coordinates, ratings, reviews, or social
// profiles. URL/logo/image are omitted until the production domain is set.
export function localBusinessJsonLd() {
  const a = business.address;
  const hasAddress = Boolean(a.street || a.city || a.state || a.zip);
  const sameAs = Object.values(business.social).filter(Boolean);
  const hours = openingHours();
  const digits = business.phone.replace(/\D/g, "");
  const altDigits = business.alternatePhone.replace(/\D/g, "");
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    ...(SITE_URL && { "@id": BUSINESS_ID }),
    name: BUSINESS_NAME,
    description: HOME_DESCRIPTION,
    founder: { "@type": "Person", name: "Leonard Davis" },
    telephone: digits.length === 10 ? `+1${digits}` : business.phone,
    ...(altDigits && {
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: altDigits.length === 10 ? `+1${altDigits}` : business.alternatePhone,
          contactType: "customer service",
          name: "Alternate Phone",
        },
      ],
    }),
    ...(SITE_URL && {
      url: `${SITE_URL}/`,
      logo: absolute(LOGO.src),
      image: absolute(seo.ogImage || IMAGES.hero),
    }),
    ...(business.email && { email: business.email }),
    ...(hasAddress && {
      address: {
        "@type": "PostalAddress",
        ...(a.street && { streetAddress: a.street }),
        ...(a.city && { addressLocality: a.city }),
        ...(a.state && { addressRegion: a.state }),
        ...(a.zip && { postalCode: a.zip }),
        addressCountry: "US",
      },
    }),
    ...(business.serviceAreas.length > 0 && {
      areaServed: business.serviceAreas.map((name) => ({
        "@type": /county/i.test(name) ? "AdministrativeArea" : "City",
        name,
      })),
    }),
    ...(hours.length > 0 && { openingHoursSpecification: hours }),
    ...(sameAs.length > 0 && { sameAs }),
  };
  return JSON.stringify(data);
}

// Service page markup. Linked to the business entity; no prices, ratings, or reviews.
export function serviceJsonLd(service: { title: string; path: string; metaDescription: string }) {
  return {
    "@type": "Service",
    "@id": `${pageUrl(service.path)}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: pageUrl(service.path),
    provider: { "@id": BUSINESS_ID },
    areaServed: business.serviceAreas.map((name) => ({
      "@type": /county/i.test(name) ? "AdministrativeArea" : "City",
      name,
    })),
  };
}

// Breadcrumb trail: Home → (optional parent) → current page.
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: pageUrl(t.path),
    })),
  };
}

export function servicePageHead(service: {
  title: string;
  path: string;
  seoTitle: string;
  metaDescription: string;
  image?: string;
}) {
  return pageHead({
    title: service.seoTitle,
    description: service.metaDescription,
    path: service.path,
    jsonLd: [
      serviceJsonLd(service),
      breadcrumbJsonLd([{ name: service.title, path: service.path }]),
    ],
  });
}

export function areaHubHead() {
  return pageHead({
    title: "Service Areas: Port Huron & St. Clair County, MI | Blue Water",
    description:
      "Blue Water Handyman LLC serves Port Huron, Marysville, Fort Gratiot, St. Clair and communities across St. Clair and Macomb counties, MI. See where we work.",
    path: "/service-areas",
    jsonLd: [breadcrumbJsonLd([{ name: "Service Areas", path: "/service-areas" }])],
  });
}

export function areaPageHead(city: {
  name: string;
  path: string;
  seoTitle: string;
  metaDescription: string;
  indexable: boolean;
}) {
  return pageHead({
    title: city.seoTitle,
    description: city.metaDescription,
    path: city.path,
    noindex: !city.indexable,
    jsonLd: [
      breadcrumbJsonLd([
        { name: "Service Areas", path: "/service-areas" },
        { name: city.name, path: city.path },
      ]),
    ],
  });
}
