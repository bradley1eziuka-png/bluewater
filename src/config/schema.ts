// ───────────────────────────────────────────────────────────────────────────
// Site config schema. Every business-specific value lives in
// site.config.json and is validated against this schema at startup, so a typo
// fails loudly instead of shipping a broken page.
// ───────────────────────────────────────────────────────────────────────────
import { z } from "zod";

export const SERVICE_KEYS = [
  "kitchen",
  "bathroom",
  "windows",
  "siding",
  "drywallTrim",
  "decksFences",
  "roofing",
  "flooring",
  "additions",
  "handyman",
  "propertyMaintenance",
  "concreteMasonry",
  "painting",
  "evictionCleanouts",
] as const;
export type ServiceKey = (typeof SERVICE_KEYS)[number];

export const IMAGE_KEYS = ["hero", "trust", "framing", "flooringRoom", "flooringCorner"] as const;
export type ImageKey = (typeof IMAGE_KEYS)[number];

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a 6-digit hex color like #142337");
const optionalText = z.string().default("");

const faq = z.object({ q: z.string().min(1), a: z.string().min(1) });
const hoursRow = z.object({ days: z.string().min(1), hours: z.string().min(1) });

export const siteConfigSchema = z.object({
  business: z.object({
    name: z.string().min(1),
    shortName: optionalText,
    // Region shown in page titles and the hero pill, e.g. "St. Clair County, MI".
    // Falls back to "City, ST" from the address when empty.
    locationLabel: optionalText,
    phone: z.string().min(7),
    // Optional second number, shown as "Alternate Phone".
    alternatePhone: optionalText,
    // Owner-confirmed: free estimates, and 24-hour on-call service calls (kept separate from `hours`).
    freeEstimates: z.boolean().default(false),
    onCall24h: z.boolean().default(false),
    email: optionalText,
    address: z
      .object({
        // Service-area business: never published. Rendering and structured data ignore this field.
        street: optionalText,
        city: optionalText,
        state: optionalText,
        zip: optionalText,
      })
      .default({}),
    // Only list areas the business confirmed. Empty = nothing is shown.
    serviceAreas: z.array(z.string()).default([]),
    hours: z.array(hoursRow).default([]),
    social: z
      .object({
        facebook: optionalText,
        instagram: optionalText,
        google: optionalText,
        yelp: optionalText,
        nextdoor: optionalText,
        youtube: optionalText,
      })
      .default({}),
  }),

  branding: z
    .object({
      // Leave src empty to show a generic house mark. Example: "/logo.png"
      logo: z.object({ src: optionalText, alt: optionalText }).default({}),
      favicon: z.string().default("/favicon.svg"),
      // Leave empty to keep the template's default palette.
      colors: z.object({ primary: hex.optional(), accent: hex.optional() }).default({}),
      // Override any image with a path under /public (e.g. "/images/hero.jpg") or a full URL.
      images: z.record(z.enum(IMAGE_KEYS), z.string()).default({}),
    })
    .default({}),

  services: z
    .object({
      // Order here = order in nav, footer, and homepage grid (first 3 on the homepage).
      enabled: z.array(z.enum(SERVICE_KEYS)).min(1),
      overrides: z
        .record(
          z.enum(SERVICE_KEYS),
          z.object({
            title: z.string().optional(),
            shortDescription: z.string().optional(),
          }),
        )
        .default({}),
    })
    .default({ enabled: [...SERVICE_KEYS], overrides: {} }),

  // Every field is optional; missing ones fall back to src/config/defaults.ts.
  content: z
    .object({
      hero: z
        .object({
          eyebrow: z.string().optional(),
          headline: z.string().optional(),
          tagline: z.string().optional(),
          subheadline: z.string().optional(),
        })
        .default({}),
      about: z
        .object({
          eyebrow: z.string().optional(),
          title: z.string().optional(),
          body: z.string().optional(),
          badgeTitle: z.string().optional(),
          badgeText: z.string().optional(),
        })
        .default({}),
      faqs: z.array(faq).optional(),
      footerBlurb: z.string().optional(),
      finalCta: z.object({ title: z.string().optional(), body: z.string().optional() }).default({}),
      // Google reviews shown as review cards. Only items with approved: true render;
      // with none approved (or none listed) the whole section is hidden.
      reviews: z
        .object({
          // Optional Google Business Profile reviews URL. Leave empty until confirmed;
          // the "View All Google Reviews" link only renders when this is set.
          googleReviewsUrl: optionalText,
          // Overall Google Business Profile rating + total review count. Set display: true
          // ONLY after the owner has verified both numbers on the live profile; never
          // compute them from the featured reviews. Drives the hero pill and summary.
          snapshot: z
            .object({
              display: z.boolean().default(false),
              rating: z.number().min(1).max(5).optional(),
              count: z.number().int().positive().optional(),
            })
            .default({}),
          items: z
            .array(
              z.object({
                author: z.string().min(1),
                rating: z.number().int().min(1).max(5),
                text: z.string().min(1),
                approved: z.boolean().default(false),
              }),
            )
            .default([]),
        })
        .default({}),
      // Real customer reviews only. Empty array = the section is not rendered.
      testimonials: z
        .array(
          z.object({
            quote: z.string().min(1),
            author: z.string().min(1),
            detail: z.string().optional(),
          }),
        )
        .default([]),
    })
    .default({}),

  seo: z
    .object({
      // Production URL with no trailing slash, e.g. "https://example.com"
      // Must be the real production domain: https, no localhost, and no preview/staging hosts
      // (so a preview URL can never reach canonical tags, the sitemap, or structured data).
      siteUrl: optionalText.refine(
        (v) =>
          v === "" ||
          (/^https:\/\/[^/\s]+\.[^/\s]+\/?$/i.test(v) &&
            !/(localhost|127\.0\.0\.1|\.local\b|\.vercel\.app|\.netlify\.app|\.pages\.dev|\.onrender\.com|\.workers\.dev)/i.test(
              v,
            )),
        "Use the production origin, e.g. https://example.com (https only; no localhost or preview hosts)",
      ),
      title: optionalText,
      description: optionalText,
      ogImage: optionalText,
      locale: z.string().default("en_US"),
    })
    .default({}),

  form: z
    .object({
      // demo = not connected (never reports success). See README → Estimate form.
      provider: z.enum(["demo", "formspree", "ghl-webhook"]).default("demo"),
      formspreeId: optionalText,
      webhookUrl: optionalText,
      showDemoNotice: z.boolean().default(true),
    })
    .default({}),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
