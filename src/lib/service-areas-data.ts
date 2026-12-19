// ───────────────────────────────────────────────────────────────────────────
// Service-area pages. Source of truth for /service-areas and /service-areas/<city>.
//
// Rules: describe only confirmed facts — the business is based in Port Huron and serves the
// communities in site.config.json → business.serviceAreas. No invented local projects,
// customers, offices, distances, or city-specific experience. Geography statements are limited
// to widely documented facts (county, river/lake, neighboring communities).
//
// To add a city later: add an entry below (its name must already be in business.serviceAreas),
// create src/routes/service-areas.<slug>.tsx (copy an existing one), and set `indexable: true`
// only when the page has enough genuinely useful, non-duplicated content. Pages with
// `indexable: false` stay reachable but are served `noindex` and left out of the sitemap.
// ───────────────────────────────────────────────────────────────────────────
import type { ServiceKey } from "@/config";

export type AreaHighlight = { title: string; body: string; services: ServiceKey[] };
export type AreaCity = {
  slug: string;
  name: string;
  path: string;
  indexable: boolean;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  geography: string;
  intro: string;
  highlights: AreaHighlight[];
  businessNote: string;
  getStarted: string[];
  faqs: { q: string; a: string }[];
  nearby: string[]; // slugs of other city pages to cross-link
};

export const AREA_CITIES: AreaCity[] = [
  {
    slug: "marysville-mi",
    name: "Marysville",
    path: "/service-areas/marysville-mi",
    indexable: true,
    h1: "Handyman & Remodeling Services in Marysville, MI",
    seoTitle: "Handyman & Remodeling in Marysville, MI | Blue Water Handyman",
    metaDescription:
      "Handyman repairs, remodeling and property maintenance for Marysville, MI homes, landlords and businesses. Port Huron-based Blue Water Handyman. Free estimates.",
    geography:
      "Marysville is a city on the St. Clair River in southern St. Clair County, south of our Port Huron base.",
    intro:
      "Marysville is part of the St. Clair County service area of Blue Water Handyman LLC. Homeowners, landlords and local business owners can call about anything from a short list of repairs to a larger remodel, and the same contractor can handle the whole job.",
    highlights: [
      {
        title: "Repairs and upkeep for Marysville homes",
        body: "Patching drywall, replacing damaged trim, fixing doors and handling a full honey-do list in one visit are the most common reasons homeowners call. Painting and drywall work often go hand in hand when a room is being refreshed.",
        services: ["handyman", "drywallTrim", "painting"],
      },
      {
        title: "Updating the rooms you use most",
        body: "Kitchens and bathrooms are where tile, flooring and finish carpentry matter most. Flooring can be installed on its own or as part of a larger remodel.",
        services: ["kitchen", "bathroom", "flooring"],
      },
      {
        title: "Rental and commercial properties",
        body: "Between tenants, a unit may need a cleanout, repairs and a fresh coat of paint before it can be rented again. Ongoing maintenance for small commercial buildings is available too.",
        services: ["propertyMaintenance", "evictionCleanouts", "painting"],
      },
    ],
    businessNote:
      "Leonard Davis currently maintains five motels, so he is familiar with the steady repair needs of commercial and rental properties.",
    getStarted: [
      "Call or send the estimate form and mention that the property is in Marysville.",
      "Describe the work, including the room or area, the condition it is in now, and any timing you have in mind.",
      "Photos are welcome if you have them. We will follow up to talk through the project before any work is scheduled.",
    ],
    faqs: [
      {
        q: "Do you work in Marysville?",
        a: "Yes. Marysville is part of our regular St. Clair County service area, and we are based in nearby Port Huron.",
      },
      {
        q: "Can you combine several small repairs into one visit in Marysville?",
        a: "Yes. Many customers keep a running list of small jobs. Send the full list when you call and we will talk through how to handle it together.",
      },
      {
        q: "Do you work on rental properties in Marysville?",
        a: "Yes. Landlords and property managers can call about repairs, painting, flooring, cleanouts between tenants and ongoing maintenance.",
      },
      {
        q: "Do you offer 24-hour service calls in Marysville?",
        a: "Yes. Blue Water Handyman LLC offers 24-hour service calls by phone, including in Marysville. Call either number and describe the problem. We can't guarantee a specific arrival time, and remodeling and larger projects are scheduled during regular business hours.",
      },
      {
        q: "Are estimates free in Marysville?",
        a: "Yes. Estimates are free. Other services, such as repairs and projects, are quoted separately.",
      },
    ],
    nearby: ["fort-gratiot-mi", "st-clair-mi"],
  },
  {
    slug: "fort-gratiot-mi",
    name: "Fort Gratiot",
    path: "/service-areas/fort-gratiot-mi",
    indexable: true,
    h1: "Remodeling & Handyman Services in Fort Gratiot, MI",
    seoTitle: "Remodeling & Handyman in Fort Gratiot, MI | Blue Water Handyman",
    metaDescription:
      "Kitchen and bathroom remodeling, flooring, decks, fences and repairs in Fort Gratiot, MI, from Port Huron-based Blue Water Handyman LLC. Free estimates.",
    geography:
      "Fort Gratiot Township borders Port Huron on the north, near where Lake Huron meets the St. Clair River.",
    intro:
      "Fort Gratiot is next door to our Port Huron base. Blue Water Handyman LLC takes on remodeling, repair and outdoor projects for Fort Gratiot homeowners and handles maintenance for local businesses and rentals.",
    highlights: [
      {
        title: "Remodeling projects",
        body: "Kitchen and bathroom renovations, new flooring and the finish carpentry that ties a room together can be handled by one contractor instead of several. Larger plans, such as additions or framing work, start with a conversation about scope.",
        services: ["kitchen", "bathroom", "flooring", "additions"],
      },
      {
        title: "Decks, fences and outdoor work",
        body: "Michigan weather is hard on outdoor structures. New decks and fences, repairs to loose boards and leaning posts, and concrete or masonry work for walkways and pads are all part of the work.",
        services: ["decksFences", "concreteMasonry", "siding"],
      },
      {
        title: "Commercial and rental property upkeep",
        body: "Business owners and landlords can call about repairs, painting, winterization and ongoing building maintenance.",
        services: ["propertyMaintenance", "painting", "handyman"],
      },
    ],
    businessNote:
      "With 35 years of hands-on experience on homes, stores and schools, Leonard Davis can talk through both small repairs and larger construction questions.",
    getStarted: [
      "Call either number or use the estimate form, and note that the property is in Fort Gratiot.",
      "Tell us what you want done, how big the area is and whether it is inside or outside.",
      "We will follow up to discuss the scope, answer your questions and explain what to expect.",
    ],
    faqs: [
      {
        q: "Do you serve Fort Gratiot as well as Port Huron?",
        a: "Yes. Fort Gratiot is part of our primary St. Clair County service area, right next to our Port Huron base.",
      },
      {
        q: "Can you handle a remodel that includes flooring, trim and painting?",
        a: "Yes. Those trades are part of the same business, so a remodel does not need to be split among separate contractors. Describe each part of the project when you request an estimate.",
      },
      {
        q: "Do you build or repair decks and fences in Fort Gratiot?",
        a: "Yes. We build new decks and fences and repair existing ones. Size, materials and the condition of the existing structure all affect the plan and estimate.",
      },
      {
        q: "Do you offer 24-hour service calls in Fort Gratiot?",
        a: "Yes. Blue Water Handyman LLC offers 24-hour service calls by phone, including in Fort Gratiot. Call either number and describe the problem. We can't guarantee a specific arrival time, and remodeling and larger projects are scheduled during regular business hours.",
      },
      {
        q: "Are estimates free in Fort Gratiot?",
        a: "Yes. Estimates are free. Other services, such as repairs and projects, are quoted separately.",
      },
    ],
    nearby: ["marysville-mi", "st-clair-mi"],
  },
  {
    slug: "st-clair-mi",
    name: "St. Clair",
    path: "/service-areas/st-clair-mi",
    indexable: true,
    h1: "Home Repair & Remodeling in St. Clair, MI",
    seoTitle: "Home Repair & Remodeling in St. Clair, MI | Blue Water Handyman",
    metaDescription:
      "Siding, windows, roofing, flooring, remodeling and repairs in St. Clair, MI from Port Huron-based Blue Water Handyman LLC. Free estimates.",
    geography:
      "St. Clair is a city on the St. Clair River in St. Clair County, south of Marysville and Port Huron.",
    intro:
      "St. Clair is in the southern part of our primary service area. Blue Water Handyman LLC serves homeowners, landlords and business owners there with exterior repairs, remodeling and everyday property maintenance, and can take on a single repair or a project with several parts.",
    highlights: [
      {
        title: "Exterior repairs and replacements",
        body: "Siding, windows and roofing protect a building from weather. Damaged siding, drafty or broken windows and roof leaks are worth looking at before moisture reaches the structure underneath.",
        services: ["siding", "windows", "roofing"],
      },
      {
        title: "Interior updates",
        body: "Flooring, drywall, trim, painting and kitchen or bathroom renovations can be planned together so one crew finishes the whole space.",
        services: ["flooring", "drywallTrim", "kitchen", "bathroom"],
      },
      {
        title: "Building and property projects",
        body: "Concrete flatwork, brick and block work, framing, garages and pole barns are available for residential and commercial properties, along with ongoing maintenance for business owners.",
        services: ["concreteMasonry", "additions", "propertyMaintenance"],
      },
    ],
    businessNote:
      "Blue Water Handyman LLC serves both residential and commercial customers, and Leonard Davis currently maintains five motels alongside his residential work.",
    getStarted: [
      "Call or send the estimate form and let us know the property is in St. Clair.",
      "Describe the problem or project, including what you see, how large the area is and any deadlines.",
      "We will follow up to talk through the work and what the estimate depends on.",
    ],
    faqs: [
      {
        q: "Is St. Clair within your service area?",
        a: "Yes. St. Clair is part of our St. Clair County service area. We are based in Port Huron.",
      },
      {
        q: "What should I tell you about a siding, window or roof problem?",
        a: "Where the damage is, how long you have noticed it and roughly how large the area is. Photos help if you have them. We will talk through whether a repair or a larger replacement makes sense.",
      },
      {
        q: "Do you work on commercial buildings in St. Clair?",
        a: "Yes. We work on both residential and commercial properties, including repairs, painting and ongoing maintenance.",
      },
      {
        q: "Do you offer 24-hour service calls in St. Clair?",
        a: "Yes. Blue Water Handyman LLC offers 24-hour service calls by phone, including in St. Clair. Call either number and describe the problem. We can't guarantee a specific arrival time, and remodeling and larger projects are scheduled during regular business hours.",
      },
      {
        q: "Are estimates free in St. Clair?",
        a: "Yes. Estimates are free. Other services, such as repairs and projects, are quoted separately.",
      },
    ],
    nearby: ["marysville-mi", "fort-gratiot-mi"],
  },
];

export const getAreaCity = (slug: string) => AREA_CITIES.find((c) => c.slug === slug);

// Communities listed on /service-areas, grouped by county (names must match business.serviceAreas).
export const AREA_GROUPS: { county: string; blurb: string; cities: string[] }[] = [
  {
    county: "St. Clair County",
    blurb: "Our primary service area, where we are based.",
    cities: [
      "Port Huron",
      "Marysville",
      "Fort Gratiot",
      "Lexington",
      "St. Clair",
      "Marine City",
      "Algonac",
    ],
  },
  {
    county: "Macomb County",
    blurb: "An additional market we serve.",
    cities: ["Chesterfield"],
  },
];

// Page for a community name: Port Huron is covered by the homepage; others by AREA_CITIES.
export function areaPathFor(name: string): string | undefined {
  if (name === "Port Huron") return "/";
  return AREA_CITIES.find((c) => c.name === name)?.path;
}
