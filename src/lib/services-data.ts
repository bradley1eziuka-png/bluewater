// ───────────────────────────────────────────────────────────────────────────
// Service content for Blue Water Handyman LLC.
//
// Every service page is generated from this single source of truth so all
// pages share one voice, layout, and visual system. Copy sticks to what the
// owner confirmed: no invented guarantees, certifications, or statistics, and
// no regulated electrical or plumbing work.
//
// Photos (`photo`): authentic client photos, or AI-generated illustrations
// flagged `illustrative: true` (labelled on the site, never used in galleries).
// Services without one render an icon panel instead of unrelated imagery.
//
// To hide a service, remove its key from site.config.json → services.enabled.
// Its page then returns 404 and it disappears from the nav, footer, homepage,
// and form dropdown.
// ───────────────────────────────────────────────────────────────────────────

import {
  AppWindow,
  Bath,
  BrickWall,
  CookingPot,
  Fence,
  Hammer,
  House,
  HousePlus,
  Layers,
  PaintRoller,
  Ruler,
  Trash2,
  Warehouse,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { siteConfig, type ServiceKey } from "@/config";
import { IMAGES } from "./site-images";
import { BUSINESS_CALL_TEXT } from "./site-config";
import { SERVICE_SEO } from "./services-seo";

export type ServiceStep = { number: string; title: string; description: string };
export type ServiceBenefit = { title: string; description: string };
export type ServiceFaq = { q: string; a: string };
export type GalleryItem = { src: string; alt: string; label: string; position?: string };
export type ServicePhoto = {
  src: string;
  // 800px-wide variant for cards (srcSet); falls back to src.
  srcSmall?: string;
  alt: string;
  position?: string;
  // true = AI-generated illustration (labelled on the site), false/absent = authentic client photo.
  illustrative?: boolean;
  // Overrides the default caption shown under illustrative images on service pages.
  caption?: string;
};

export interface ServiceConfig {
  key: ServiceKey;
  slug: string;
  path: string;
  title: string;
  // Shorter/alternate title for the homepage card only (falls back to title).
  cardTitle?: string;
  eyebrow: string;
  shortDescription: string;
  // SEO / search-intent fields (see services-seo.ts)
  h1: string;
  seoTitle: string;
  metaDescription: string;
  related: ServiceKey[];
  icon: LucideIcon;
  explanation: { title: string; body: string };
  // Typical work, shown when the service has no authentic photo.
  includes: string[];
  benefits: ServiceBenefit[];
  process: ServiceStep[];
  gallery: GalleryItem[];
  faqs: ServiceFaq[];
  // Card / explanation image: authentic client photo or labelled illustration (optional).
  photo?: ServicePhoto;
  // Wide image for the page hero background (optional; navy gradient without it).
  heroImage?: string;
  heroAlt: string;
}

const SHARED_PROCESS: ServiceStep[] = [
  {
    number: "01",
    title: "Request an Estimate",
    description: `${BUSINESS_CALL_TEXT}, or send the estimate form with what you need done and where the property is.`,
  },
  {
    number: "02",
    title: "Discuss Your Project",
    description:
      "We follow up to go over the scope of the work, your questions, and what to expect before anything starts.",
  },
  {
    number: "03",
    title: "Get the Work Done",
    description:
      "Once the plan is clear, the work gets done with dependable workmanship from start to finish.",
  },
];

// AI-generated, illustrative service imagery. NOT photos of Blue Water Handyman LLC projects.
const illustration = (base: string, alt: string, position?: string): ServicePhoto => ({
  src: `/images/illustrative/${base}-illustrative.webp`,
  srcSmall: `/images/illustrative/${base}-illustrative-800.webp`,
  alt: `Illustrative AI-generated image: ${alt}`,
  illustrative: true,
  ...(position ? { position } : {}),
});

// Authentic client project photos, cropped 4:3 from the originals for service cards and pages.
// Source projects are in projects-data.ts. No illustrative label: these are real work.
const AUTHENTIC: Record<
  | "kitchen"
  | "bathroom"
  | "windows"
  | "siding"
  | "flooring"
  | "additions"
  | "handyman"
  | "roofing"
  | "propertyMaintenance"
  | "concreteMasonry"
  | "painting",
  ServicePhoto
> = {
  kitchen: {
    src: "/images/services/service-kitchen.webp",
    srcSmall: "/images/services/service-kitchen-800.webp",
    alt: "Kitchen with painted gray cabinets, a patterned backsplash, a double sink, and wood-look flooring",
  },
  bathroom: {
    src: "/images/services/service-bathroom.webp",
    srcSmall: "/images/services/service-bathroom-800.webp",
    alt: "Bathroom with horizontal white wall paneling, a patterned shower curtain, and a white vanity",
  },
  windows: {
    src: "/images/services/service-windows.webp",
    srcSmall: "/images/services/service-windows-800.webp",
    alt: "New window set in a brick wall wrapped in house wrap, with a ladder in front",
  },
  siding: {
    src: "/images/services/service-siding.webp",
    srcSmall: "/images/services/service-siding-800.webp",
    alt: "Home with house wrap above red vinyl siding and an installer on an orange ladder at a new window",
  },
  flooring: {
    src: "/images/services/service-flooring.webp",
    srcSmall: "/images/services/service-flooring-800.webp",
    alt: "Finished gray plank floor with white baseboards in a room with yellow walls",
  },
  additions: {
    src: "/images/services/service-additions.webp",
    srcSmall: "/images/services/service-additions-800.webp",
    alt: "Interior framing with OSB sheathing, new windows, and exposed roof rafters during a renovation",
  },
  handyman: {
    src: "/images/services/service-handyman.webp",
    srcSmall: "/images/services/service-handyman-800.webp",
    alt: "Finished bedroom with a floral accent wallpaper wall, light blue walls, and a bed with blue bedding",
  },
  roofing: {
    src: "/images/services/service-roofing.webp",
    srcSmall: "/images/services/service-roofing-800.webp",
    alt: "Roof with old shingles torn off and new underlayment and shingles being installed",
  },
  propertyMaintenance: {
    src: "/images/services/service-propertyMaintenance.webp",
    srcSmall: "/images/services/service-propertyMaintenance-800.webp",
    alt: "Covered walkway along a freshly painted yellow building with green doors",
  },
  painting: {
    src: "/images/services/service-painting.webp",
    srcSmall: "/images/services/service-painting-800.webp",
    alt: "Yellow-painted brick building with red doors, white trim, and ornamental iron porch posts",
  },
  concreteMasonry: {
    src: "/images/services/service-concreteMasonry.webp",
    srcSmall: "/images/services/service-concreteMasonry-800.webp",
    alt: "Curved stone seating wall edging a patio of large gray paver stones",
  },
};

const FRAMING_ALT =
  "Exposed roof rafters and new wall framing during an interior renovation in progress";
const FLOORING_ROOM_ALT =
  "Plank flooring being installed in a bedroom, with a circular saw and flooring boxes on the floor — work in progress";
const FLOORING_CORNER_ALT =
  "Partially installed plank flooring in an empty room, with tools and flooring boxes — work in progress";

type Base = Omit<
  ServiceConfig,
  "key" | "path" | "process" | "gallery" | "h1" | "seoTitle" | "metaDescription" | "related"
> & {
  gallery?: GalleryItem[];
};

const BASE: Record<ServiceKey, Base> = {
  kitchen: {
    slug: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Kitchen renovations, layout improvements, flooring, finish carpentry, and general kitchen updates from an experienced local contractor.",
    icon: CookingPot,
    explanation: {
      title: "A Kitchen That Works the Way You Do",
      body: "The kitchen is the room most households use every day, so even small changes are noticeable. Whether you're updating a tired space or rethinking the layout, Leonard draws on decades of construction and remodeling experience to handle the carpentry, flooring, and finish work that make a kitchen feel complete. Larger projects and smaller updates are both welcome.",
    },
    includes: [
      "Layout improvements",
      "Kitchen flooring",
      "Finish carpentry and trim",
      "General kitchen updates",
    ],
    benefits: [
      {
        title: "Hands-On Experience",
        description:
          "Thirty-five years in construction and remodeling means the details of a kitchen build are familiar territory.",
      },
      {
        title: "One Contractor for the Work",
        description:
          "Carpentry, flooring, and finishing can be handled together instead of coordinating several crews yourself.",
      },
      {
        title: "Projects of Any Size",
        description:
          "From a few targeted updates to a larger renovation, you can talk through the scope that fits your home.",
      },
    ],
    faqs: [
      {
        q: "Can you handle a full kitchen renovation?",
        a: "Kitchen renovations and layout improvements are part of the work. Call to describe what you have in mind and we'll talk through how to approach it.",
      },
      {
        q: "Do you also install the flooring?",
        a: "Yes. Flooring and finish carpentry can be part of the same kitchen project.",
      },
    ],
    // Client-supplied image (Images/…_1996.jpg). The owner states it is real, but its provenance is not
    // conclusively resolved, so it keeps the "Illustrative image" label and stays out of the Our Work gallery.
    photo: {
      src: "/images/illustrative/kitchen-remodeling-client-illustrative.webp",
      srcSmall: "/images/illustrative/kitchen-remodeling-client-illustrative-800.webp",
      alt: "Illustrative image of a kitchen with gray cabinets, a mosaic tile backsplash, and wood-look flooring",
      illustrative: true,
      caption:
        "Illustrative image representing this type of service. Actual project photos are featured in our work gallery.",
    },
    heroAlt: "",
  },
  bathroom: {
    slug: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Bathroom renovations, tile installation, fixture updates, and functional bathroom improvements for homes and rental properties.",
    icon: Bath,
    explanation: {
      title: "Practical Bathroom Updates, Done Carefully",
      body: "A bathroom has to handle moisture, tight spaces, and daily use, which is why careful workmanship matters here. Blue Water Handyman LLC handles bathroom renovations including tile installation, fixture updates, and the carpentry and finish work that tie the room together, for both homeowners and property owners.",
    },
    includes: [
      "Bathroom renovations",
      "Tile installation",
      "Fixture updates",
      "Functional layout improvements",
    ],
    benefits: [
      {
        title: "Tile and Finish Work",
        description:
          "Clean tile installation and finish detailing that holds up to everyday moisture and use.",
      },
      {
        title: "Updates That Make Sense",
        description:
          "Improvements are focused on how the bathroom is actually used, not just how it looks.",
      },
      {
        title: "Experience Behind the Work",
        description: "Decades of remodeling experience across homes and commercial buildings.",
      },
    ],
    faqs: [
      {
        q: "Do you install tile?",
        a: "Yes. Tile installation is part of the bathroom remodeling work, along with fixture updates and finish carpentry.",
      },
      {
        q: "Can you work on rental or commercial bathrooms?",
        a: "Yes. Residential and commercial properties are both part of the work.",
      },
    ],
    photo: AUTHENTIC.bathroom,
    heroAlt: "",
  },
  windows: {
    slug: "window-replacement",
    title: "Window Replacement",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Window replacement and related home improvement work, including the trim and finish carpentry around the new windows.",
    icon: AppWindow,
    explanation: {
      title: "New Windows, Properly Finished",
      body: "Replacing windows is about more than swapping the glass. The opening, the surrounding framing, and the interior and exterior trim all affect how the finished window looks and performs. Blue Water Handyman LLC handles window replacement along with the related carpentry and repair work so the job is finished cleanly.",
    },
    includes: [
      "Window replacement",
      "Opening and framing repairs",
      "Interior trim and casing",
      "Related exterior repairs",
    ],
    benefits: [
      {
        title: "Carpentry Know-How",
        description:
          "Window work often turns up framing or trim issues. Construction experience helps deal with them on the spot.",
      },
      {
        title: "Clean Finish Work",
        description: "Trim and surrounding repairs are handled as part of the project.",
      },
      {
        title: "Homes and Businesses",
        description: "Residential and commercial buildings are both part of the work.",
      },
    ],
    faqs: [
      {
        q: "Can you repair the trim around the windows too?",
        a: "Yes. Interior trim and related carpentry repairs are a normal part of window projects.",
      },
      {
        q: "Do you replace windows in commercial buildings?",
        a: "Yes, residential and commercial properties are both welcome.",
      },
    ],
    photo: AUTHENTIC.windows,
    heroAlt: "",
  },
  siding: {
    slug: "siding",
    title: "Siding",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Siding installation, replacement, and repairs to protect your property and refresh how it looks from the street.",
    icon: House,
    explanation: {
      title: "Siding Installation, Replacement, and Repair",
      body: "Siding is a property's first line of defense against Michigan weather, and damaged sections can let moisture in. Whether you need a few damaged areas repaired or a complete replacement, Blue Water Handyman LLC brings construction experience to the job so the work is solid behind the surface as well as on it.",
    },
    includes: [
      "Siding installation",
      "Full or partial replacement",
      "Damaged siding repairs",
      "Trim and related exterior carpentry",
    ],
    benefits: [
      {
        title: "Repairs or Replacement",
        description:
          "Fix a damaged section or redo the whole exterior, depending on what the property needs.",
      },
      {
        title: "Construction Background",
        description:
          "Experience building houses and commercial buildings helps spot problems under the surface.",
      },
      {
        title: "Curb Appeal",
        description: "Fresh, well-installed siding changes how a property looks from the street.",
      },
    ],
    faqs: [
      {
        q: "Do you do small siding repairs?",
        a: "Yes. Repairs to damaged sections are part of the work, as well as full installations and replacements.",
      },
      {
        q: "Can you handle siding on a commercial building?",
        a: "Yes. Residential and commercial properties are both welcome.",
      },
    ],
    photo: AUTHENTIC.siding,
    heroAlt: "",
  },
  drywallTrim: {
    slug: "drywall-trim",
    title: "Drywall & Trim",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Drywall installation and repairs, interior trim, molding, and finish carpentry for a clean, finished look inside.",
    icon: Ruler,
    explanation: {
      title: "Clean Walls and Finished Edges",
      body: "Smooth drywall and well-fitted trim are what make a room look finished. Blue Water Handyman LLC handles drywall installation and repair along with baseboards, casings, molding, and other finish carpentry, whether it's one patched wall or a full interior project.",
    },
    includes: [
      "Drywall installation",
      "Drywall repairs and patching",
      "Interior trim and molding",
      "Finish carpentry",
    ],
    benefits: [
      {
        title: "Repairs and New Work",
        description: "Patching damaged walls and hanging new drywall are both part of the job.",
      },
      {
        title: "Finish Carpentry Skills",
        description:
          "Trim and molding are fitted with the care that comes from decades of carpentry.",
      },
      {
        title: "Fits Into Bigger Projects",
        description: "Pairs naturally with kitchen, bathroom, flooring, and addition projects.",
      },
    ],
    faqs: [
      {
        q: "Can you repair a damaged wall?",
        a: "Yes. Drywall repairs are a regular part of the work, from small patches to larger sections.",
      },
      {
        q: "Do you install baseboards and molding?",
        a: "Yes. Interior trim, molding, and finish carpentry are all included.",
      },
    ],
    photo: illustration(
      "drywall-trim",
      "a room with smooth gray walls, white crown molding, and wide door and window trim",
      "center 40%",
    ),
    heroAlt: "",
  },
  decksFences: {
    slug: "decks-fences",
    title: "Decks & Fences",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Deck and fence construction, repairs, and improvements to make better use of your outdoor space.",
    icon: Fence,
    explanation: {
      title: "Outdoor Projects Built to Last",
      body: "A good deck or fence adds usable space, privacy, and value to a property. Blue Water Handyman LLC builds new decks and fences and repairs or improves existing ones, with the practical carpentry experience needed to build things that stand up to Michigan weather.",
    },
    includes: [
      "New deck construction",
      "Fence construction",
      "Deck and fence repairs",
      "Improvements to existing structures",
    ],
    benefits: [
      {
        title: "Build or Repair",
        description: "New construction, repairs, and upgrades to what you already have.",
      },
      {
        title: "Carpentry Experience",
        description: "Solid framing and careful fastening come from years of building.",
      },
      {
        title: "Homes and Businesses",
        description: "Backyard projects and commercial property fencing are both welcome.",
      },
    ],
    faqs: [
      {
        q: "Can you repair an existing deck?",
        a: "Yes. Repairs and improvements to existing decks and fences are part of the work.",
      },
      {
        q: "Do you build fences for businesses?",
        a: "Yes. Residential and commercial properties are both part of the work.",
      },
    ],
    photo: illustration(
      "decks-fences",
      "a wood deck with railing beside a wood privacy fence",
      "center 55%",
    ),
    heroAlt: "",
  },
  roofing: {
    slug: "roofing",
    title: "Roofing",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Roof replacement, roof repairs, and roof leak repairs for homes and commercial buildings.",
    icon: Warehouse,
    explanation: {
      title: "Roof Repairs and Replacement",
      body: "A leaking or worn roof should not wait. Blue Water Handyman LLC handles roof replacement, general roof repairs, and leak repairs, backed by decades of experience building and maintaining houses, stores, and schools.",
    },
    includes: ["Roof replacement", "Roof repairs", "Roof leak repairs"],
    benefits: [
      {
        title: "Leak Repairs",
        description: "Track down and fix leaks before they cause more damage inside.",
      },
      {
        title: "Replacement When Needed",
        description: "Full roof replacement for residential and commercial properties.",
      },
      {
        title: "Construction Experience",
        description: "Years of building experience, including framing, inform the roofing work.",
      },
    ],
    faqs: [
      {
        q: "Do you repair roof leaks?",
        a: "Yes. Roof leak repairs are part of the work, along with general roof repairs and full replacements.",
      },
      {
        q: "Can you re-roof a commercial building?",
        a: "Residential and commercial properties are both part of the work. Call to describe the building and the job.",
      },
    ],
    photo: AUTHENTIC.roofing,
    heroAlt: "",
  },
  flooring: {
    slug: "flooring",
    title: "Flooring",
    cardTitle: "Hardwood & Laminate Flooring",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Hardwood and laminate flooring installation, ceramic tile, and flooring replacement for rooms throughout your home or business.",
    icon: Layers,
    explanation: {
      title: "Floors Installed With Care",
      body: "New flooring changes how a room looks and feels, and the quality of the installation shows for years. Blue Water Handyman LLC installs hardwood, laminate, and ceramic tile flooring, replaces worn flooring, and handles flooring as part of larger remodeling projects, with careful attention to doorways, walls, and trim so the finished floor looks right.",
    },
    includes: [
      "Hardwood flooring installation",
      "Laminate flooring installation",
      "Ceramic tile flooring",
      "Flooring replacement",
      "Flooring improvements during remodeling projects",
    ],
    benefits: [
      {
        title: "Hardwood, Laminate & Tile",
        description:
          "Hardwood and laminate flooring installation, plus ceramic tile, for the room you have in mind.",
      },
      {
        title: "Attention to Edges",
        description: "Careful fitting around walls, doorways, and trim.",
      },
      {
        title: "Part of the Remodel",
        description:
          "Flooring can be handled together with kitchen, bathroom, and other remodeling work.",
      },
    ],
    gallery: [
      {
        src: IMAGES.flooringRoom,
        alt: FLOORING_ROOM_ALT,
        label: "Flooring installation in progress",
      },
      {
        src: IMAGES.flooringCorner,
        alt: FLOORING_CORNER_ALT,
        label: "Flooring installation in progress",
      },
    ],
    faqs: [
      {
        q: "What types of flooring do you install?",
        a: "Hardwood flooring, laminate flooring, and ceramic tile flooring, including replacing existing flooring.",
      },
      {
        q: "Can flooring be part of a kitchen or bathroom remodel?",
        a: "Yes. Flooring improvements are a common part of remodeling projects, and handling them together means one contractor for the whole job.",
      },
      {
        q: "Can you install flooring in a commercial space?",
        a: "Yes. Residential and commercial properties are both part of the work.",
      },
    ],
    photo: AUTHENTIC.flooring,
    heroAlt: "",
  },
  additions: {
    slug: "additions-construction",
    title: "Additions & Construction",
    cardTitle: "Framing & Construction",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Framing, home additions, garages, pole barns, and remodeling-related construction from a contractor with decades of building experience.",
    icon: HousePlus,
    explanation: {
      title: "Building Experience From the Ground Up",
      body: "Framing is the foundation of most construction work, and Leonard has built houses, stores, and schools over a 35-year career. That experience carries over to framing for remodeling projects, additions, garages, pole barns, and other construction. Whether you need more living space or a new building on your property, you can work with one experienced contractor from framing through finish.",
    },
    includes: [
      "Framing",
      "Structural framing for additions and new buildings",
      "Remodeling-related construction",
      "Home additions",
      "Garages",
      "Pole barns",
    ],
    benefits: [
      {
        title: "Built Houses, Stores, and Schools",
        description: "Construction experience across residential and commercial buildings.",
      },
      {
        title: "Framing to Finish",
        description:
          "Framing, carpentry, and finish work handled by one experienced, family-owned contractor.",
      },
      {
        title: "Room to Grow",
        description: "Add space to your home or a new building to your property.",
      },
    ],
    gallery: [
      {
        src: IMAGES.framing,
        alt: FRAMING_ALT,
        label: "Framing in progress",
        position: "center 25%",
      },
    ],
    faqs: [
      {
        q: "What kinds of construction projects do you take on?",
        a: "Framing, home additions, garages, pole barns, and remodeling-related construction. Call to describe your project.",
      },
      {
        q: "Do you do framing for remodeling projects?",
        a: "Yes. Framing is one of our priority services, whether it's part of a remodel, an addition, or a new building.",
      },
      {
        q: "Is the project in the photos finished?",
        a: "No. The photos on this site show work in progress, such as framing during a renovation.",
      },
    ],
    photo: AUTHENTIC.additions,
    heroImage: IMAGES.hero,
    heroAlt: FRAMING_ALT,
  },
  handyman: {
    slug: "general-handyman-services",
    title: "General Handyman Services",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Household repairs, honey-do lists, and general property improvements, from small fixes to larger projects, for homes and businesses.",
    icon: Wrench,
    explanation: {
      title: "Small Jobs, Done Right",
      body: "Every property has a list of things that need fixing. Blue Water Handyman LLC takes on household repairs, general property improvements, and maintenance tasks for homes and businesses, and is happy to work through an entire honey-do list in one visit. No job is too big or too small, and small jobs get the same prompt, friendly service as larger projects.",
    },
    includes: [
      "Household repairs",
      "Honey-do lists",
      "General property improvements",
      "Small repairs and larger projects",
      "Residential and commercial handyman work",
    ],
    benefits: [
      {
        title: "One Call for the List",
        description: "Bundle several small jobs into one visit instead of hiring several people.",
      },
      {
        title: "Prompt and Friendly",
        description: "Respectful, on-time service is part of how the business works.",
      },
      {
        title: "Experience Behind Every Fix",
        description: "35 years of hands-on work means most repairs are familiar ground.",
      },
    ],
    faqs: [
      {
        q: "Do you do small jobs?",
        a: "Yes. Small repairs, carpentry, and honey-do lists are a regular part of the work.",
      },
      {
        q: "Can I combine several tasks into one visit?",
        a: "Yes. Tell us everything on your list when you call or submit the form.",
      },
      {
        q: "Do you work on commercial properties?",
        a: "Yes. Residential and commercial handyman work are both part of the business, including ongoing maintenance for property owners.",
      },
    ],

    photo: AUTHENTIC.handyman,
    heroAlt: "",
  },
  propertyMaintenance: {
    slug: "property-maintenance",
    title: "Property Maintenance",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Residential and commercial property maintenance, maintenance inspections, winterization, and ongoing building upkeep.",
    icon: Hammer,
    explanation: {
      title: "Ongoing Upkeep for Homes and Businesses",
      body: "Regular maintenance keeps small problems from turning into expensive ones. Blue Water Handyman LLC provides ongoing upkeep for residential and commercial properties, including property inspections for maintenance needs and winterization. Leonard currently handles maintenance for five motels, and welcomes property managers and owners looking for a dependable local contractor.",
    },
    includes: [
      "Residential and commercial upkeep",
      "Property inspections for maintenance needs",
      "Winterization",
      "Ongoing building maintenance",
    ],
    benefits: [
      {
        title: "Commercial Experience",
        description: "Currently maintaining five motels, along with residential properties.",
      },
      {
        title: "Catch Problems Early",
        description: "Inspections for maintenance needs help address issues before they grow.",
      },
      {
        title: "Seasonal Preparation",
        description: "Winterization to get a property ready for Michigan winters.",
      },
    ],
    faqs: [
      {
        q: "Do you work with property managers?",
        a: "Yes. Property managers and business owners are welcome to call about one-time repairs or ongoing maintenance.",
      },
      {
        q: "Do you offer winterization?",
        a: "Yes. Winterization is part of the property maintenance work.",
      },
    ],
    photo: AUTHENTIC.propertyMaintenance,
    heroAlt: "",
  },
  concreteMasonry: {
    slug: "concrete-masonry",
    title: "Concrete & Masonry",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Concrete flatwork, brickwork, and block work for walkways, patios, foundations, and repairs.",
    icon: BrickWall,
    explanation: {
      title: "Concrete, Brick, and Block",
      body: "Concrete and masonry work forms the base of a lot of construction, and the quality shows in how long it lasts. Blue Water Handyman LLC handles concrete flatwork, brickwork, and block work for residential and commercial properties.",
    },
    includes: ["Concrete flatwork", "Brickwork", "Block work"],
    benefits: [
      {
        title: "Flatwork",
        description: "Concrete flatwork for the surfaces your property needs.",
      },
      {
        title: "Brick and Block",
        description: "Brickwork and block work for new construction and repairs.",
      },
      {
        title: "Part of a Bigger Project",
        description: "Works alongside additions, garages, and other construction.",
      },
    ],
    faqs: [
      {
        q: "What kinds of concrete work do you do?",
        a: "Concrete flatwork, along with brickwork and block work.",
      },
      {
        q: "Can masonry be part of a larger project?",
        a: "Yes. It often goes hand in hand with additions, garages, and other construction.",
      },
    ],
    photo: AUTHENTIC.concreteMasonry,
    heroAlt: "",
  },
  painting: {
    slug: "painting",
    title: "Painting",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Interior and exterior painting for homes and commercial properties, including surface preparation, walls, ceilings, and trim.",
    icon: PaintRoller,
    explanation: {
      title: "Painting for Homes and Commercial Properties",
      body: "Fresh paint is one of the simplest ways to refresh a property, and the result depends on the preparation as much as the paint. Blue Water Handyman LLC takes on interior and exterior painting for residential and commercial properties, including walls, ceilings, and trim. Painting is also a regular part of larger remodeling and property maintenance projects.",
    },
    includes: [
      "Interior painting",
      "Exterior painting",
      "Walls, ceilings, and trim",
      "Surface preparation",
      "Residential and commercial properties",
      "Property painting and refreshes",
    ],
    benefits: [
      {
        title: "Interior and Exterior",
        description:
          "Painting for rooms inside the property as well as exterior surfaces and trim.",
      },
      {
        title: "Preparation Matters",
        description:
          "Surface preparation is part of the job, so the finished paint has a solid surface to go on.",
      },
      {
        title: "Homes and Commercial Properties",
        description:
          "Residential and commercial painting, including full refreshes for rental and business properties.",
      },
    ],
    faqs: [
      {
        q: "Do you paint both interiors and exteriors?",
        a: "Yes. Interior and exterior painting are both part of the work, including walls, ceilings, and trim.",
      },
      {
        q: "Do you paint commercial properties?",
        a: "Yes. Residential and commercial painting are both available, including repainting rental and business properties.",
      },
      {
        q: "Is surface preparation included?",
        a: "Preparing the surface is a normal part of painting. Describe the condition of the walls or exterior when you call and we'll talk through what the job involves.",
      },
    ],
    photo: AUTHENTIC.painting,
    heroAlt: "",
  },
  evictionCleanouts: {
    slug: "eviction-cleanouts",
    title: "Eviction Cleanouts",
    eyebrow: "Serving Port Huron, St. Clair & Macomb Counties",
    shortDescription:
      "Property cleanouts for landlords, property managers, and owners, including removal of unwanted belongings and debris to get a unit ready for its next occupant.",
    icon: Trash2,
    explanation: {
      title: "Clearing Out a Property So It Can Be Rented Again",
      body: "When a tenant leaves a unit full of furniture, belongings, and debris, the property sits empty until someone clears it. Blue Water Handyman LLC provides cleanout services for landlords, property managers, and property owners, removing unwanted furniture, belongings, and general debris so the property is ready for repairs, repainting, and its next occupant. We handle the physical cleanout work only. We do not handle legal eviction proceedings.",
    },
    includes: [
      "Residential eviction cleanouts",
      "Rental property cleanouts",
      "Removal of unwanted furniture and belongings",
      "General debris removal",
      "Property turnover preparation",
    ],
    benefits: [
      {
        title: "Built for Landlords and Property Managers",
        description:
          "Clear a unit out so it can move on to repairs, painting, and the next tenant.",
      },
      {
        title: "Furniture, Belongings, and Debris",
        description:
          "Unwanted furniture, left-behind belongings, and general debris removed from the property.",
      },
      {
        title: "Turnover Work in One Place",
        description:
          "Repairs, painting, flooring, and general upkeep can follow the cleanout with the same contractor.",
      },
    ],
    faqs: [
      {
        q: "Do you handle the legal eviction process?",
        a: "No. We provide the physical cleanout after a property has been legally vacated. Legal eviction proceedings are handled by the property owner and the courts.",
      },
      {
        q: "Who is this service for?",
        a: "Landlords, property managers, and property owners who need a rental or other property cleared out and prepared for its next occupants.",
      },
      {
        q: "Can repairs and painting follow the cleanout?",
        a: "Yes. Handyman repairs, painting, flooring, and general property maintenance are part of what we do, so turnover work can be handled together.",
      },
    ],
    heroAlt: "",
  },
};

export const SERVICE_PATHS: Record<ServiceKey, string> = Object.fromEntries(
  Object.entries(BASE).map(([k, v]) => [k, `/services/${v.slug}`]),
) as Record<ServiceKey, string>;

// Apply per-client title/description overrides from site.config.json.
export const SERVICES = Object.fromEntries(
  Object.entries(BASE).map(([key, base]) => {
    const k = key as ServiceKey;
    const o = siteConfig.services.overrides[k] ?? {};
    const seo = SERVICE_SEO[k];
    return [
      key,
      {
        ...base,
        key: k,
        h1: seo.h1,
        seoTitle: seo.seoTitle,
        metaDescription: seo.metaDescription,
        related: seo.related,
        shortDescription: seo.shortDescription ?? base.shortDescription,
        explanation: { ...base.explanation, body: seo.introBody },
        faqs: [...base.faqs, ...seo.extraFaqs],
        path: SERVICE_PATHS[k],
        process: SHARED_PROCESS,
        gallery: base.gallery ?? [],
        ...(o.title ? { title: o.title } : {}),
        ...(o.shortDescription ? { shortDescription: o.shortDescription } : {}),
      },
    ];
  }),
) as Record<ServiceKey, ServiceConfig>;

export function isServiceEnabled(key: ServiceKey) {
  return siteConfig.services.enabled.includes(key);
}

// Ordered list for the header dropdown, footer links, and the home services grid.
// Only services enabled in site.config.json appear.
export const SERVICE_LIST: ServiceConfig[] = siteConfig.services.enabled.map((k) => SERVICES[k]);
