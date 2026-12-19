// ───────────────────────────────────────────────────────────────────────────
// Derived business values used across the site. The source of truth is
// src/config/site.config.json — edit that file, not this one.
// ───────────────────────────────────────────────────────────────────────────
import { DEFAULT_CONTENT } from "@/config/defaults";
import { siteConfig } from "@/config";

const { business, seo, content } = siteConfig;

export const BUSINESS_NAME = business.name;
export const BUSINESS_SHORT_NAME = business.shortName || business.name;
export const BUSINESS_PHONE = business.phone;
export const BUSINESS_EMAIL = business.email;

// Phone normalized for tel: links — derived from the display value so one
// edit updates every call button. Assumes a US number.
const digits = BUSINESS_PHONE.replace(/\D/g, "");
export const BUSINESS_PHONE_TEL = `tel:+${digits.length === 10 ? "1" : ""}${digits}`;

// Optional alternate number (shown as "Alternate Phone"); empty string when not configured.
export const BUSINESS_ALT_PHONE = business.alternatePhone;
const altDigits = BUSINESS_ALT_PHONE.replace(/\D/g, "");
export const BUSINESS_ALT_PHONE_TEL = altDigits
  ? `tel:+${altDigits.length === 10 ? "1" : ""}${altDigits}`
  : "";

// "Call (810) 525-1526 or (810) 525-3128" — for running copy that mentions how to reach us.
export const BUSINESS_CALL_TEXT = `Call ${BUSINESS_PHONE}${BUSINESS_ALT_PHONE ? ` or ${BUSINESS_ALT_PHONE}` : ""}`;

// Owner-confirmed offers (site.config.json → business). Free applies to estimates/quotes only.
export const FREE_ESTIMATES = business.freeEstimates;
export const ON_CALL_24H = business.onCall24h;
export const CTA_PRIMARY = FREE_ESTIMATES ? "Get a Free Estimate" : "Request an Estimate";
export const CTA_FORM = FREE_ESTIMATES ? "Request Your Free Estimate" : "Request My Estimate";
export const ON_CALL_BADGE = "24-Hour Service Calls";
export const ON_CALL_PROMPT = "Need urgent assistance? Give us a call.";
// Never overpromise: no arrival-time or response-time guarantee, and not every project type.
export const ON_CALL_DISCLAIMER =
  "24-hour service calls are available by phone. We can't guarantee a specific arrival time, and remodeling and larger projects are scheduled during regular business hours.";

const { city, state } = business.address;
export const LOCATION_LABEL = business.locationLabel || [city, state].filter(Boolean).join(", ");

export const SITE_URL = seo.siteUrl.replace(/\/+$/, "");
export const LOGO = siteConfig.branding.logo;

// Config content merged over universal defaults, field by field. Empty or
// missing config fields keep the default.
function withDefaults<T extends Record<string, string>>(
  defaults: T,
  overrides: { [K in keyof T]?: string | undefined },
): { [K in keyof T]: string } {
  const out: Record<string, string> = { ...defaults };
  for (const [k, v] of Object.entries(overrides)) if (v) out[k] = v;
  return out as { [K in keyof T]: string };
}

const heroDefaults = {
  ...DEFAULT_CONTENT.hero,
  // With a city configured, the pill localizes itself; the master (no city) is unchanged.
  // Non-breaking space keeps "City, ST" together so the state never wraps alone on mobile.
  ...(LOCATION_LABEL
    ? { eyebrow: `Handyman & Remodeling in ${LOCATION_LABEL.replace(", ", ",\u00a0")}` }
    : {}),
  headline: BUSINESS_NAME,
};

export const COPY = {
  hero: withDefaults(heroDefaults, content.hero),
  about: withDefaults(DEFAULT_CONTENT.about, content.about),
  faqs: content.faqs && content.faqs.length > 0 ? content.faqs : DEFAULT_CONTENT.faqs,
  footerBlurb: content.footerBlurb || DEFAULT_CONTENT.footerBlurb,
  finalCta: withDefaults(DEFAULT_CONTENT.finalCta, content.finalCta),
  testimonials: content.testimonials,
  reviews: content.reviews,
};

// ── Google reviews (all driven by site.config.json → content.reviews) ─────────
// Add a review: append { author, rating, text, approved } to `items`. Only
// `approved: true` entries render. Keep `approved: false` until the review is
// confirmed to be from an independent customer. Text is shown verbatim.
export const APPROVED_REVIEWS = COPY.reviews.items.filter((r) => r.approved);

// Numeric claims (hero pill + reviews summary) appear only when the owner has
// verified the Google Business Profile figures and set snapshot.display = true.
// Never derive this from the featured reviews.
export const GOOGLE_RATING =
  COPY.reviews.snapshot.display && COPY.reviews.snapshot.rating && COPY.reviews.snapshot.count
    ? { rating: COPY.reviews.snapshot.rating, count: COPY.reviews.snapshot.count }
    : null;

// Verified Google Business Profile reviews link; empty until confirmed (never guessed).
export const GOOGLE_REVIEWS_URL = /^https:\/\//i.test(COPY.reviews.googleReviewsUrl ?? "")
  ? (COPY.reviews.googleReviewsUrl as string)
  : "";
