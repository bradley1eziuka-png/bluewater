// ───────────────────────────────────────────────────────────────────────────
// Fallback copy used only when a field is missing from site.config.json →
// content. Blue Water Handyman LLC's real copy lives in site.config.json.
// Do not add business facts, licenses, years in business, ratings, or reviews
// here.
// ───────────────────────────────────────────────────────────────────────────

export const DEFAULT_CONTENT = {
  hero: {
    eyebrow: "Professional Handyman & Remodeling Services",
    tagline: "Experienced Craftsmanship. Dependable Service.",
    subheadline:
      "Handyman services, remodeling, and property maintenance for homes and businesses.",
  },
  about: {
    eyebrow: "About Us",
    title: "Experienced, Owner-Led Service",
    body: "A clear conversation about your goals and the details of the job is the best way to start a project with confidence.",
    badgeTitle: "Craftsmanship",
    badgeText: "in every detail",
  },
  faqs: [
    {
      q: "How do I get started?",
      a: "Share what you need done and where the property is. A quick conversation about the work and your timeline is the best first step.",
    },
  ],
  footerBlurb: "Handyman, remodeling, and property maintenance for homes and businesses.",
  finalCta: {
    title: "Have a Project in Mind?",
    body: "Whether it's a quick repair or a full remodel, the first step is a conversation.",
  },
  seo: {
    description:
      "Handyman, remodeling, and property maintenance services for homes and businesses.",
  },
} as const;

export const DEFAULT_IMAGES = {
  hero: "/images/hero-roof-framing.webp",
  trust: "/images/about-wall-framing.webp",
  framing: "/images/framing-in-progress.webp",
  flooringRoom: "/images/flooring-install-room.webp",
  flooringCorner: "/images/flooring-install-corner.webp",
} as const;
