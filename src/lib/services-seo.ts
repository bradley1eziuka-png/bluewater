// ───────────────────────────────────────────────────────────────────────────
// Per-service SEO and search-intent copy: H1, title tag, meta description,
// intro, extra FAQs, and related-service links. Merged into services-data.ts.
// Keep claims limited to what the owner confirmed: no prices, guarantees,
// timelines, emergency/same-day availability, or regulated electrical/plumbing.
// ───────────────────────────────────────────────────────────────────────────
import type { ServiceKey } from "@/config";
import { BUSINESS_CALL_TEXT } from "./site-config";

export type ServiceSeo = {
  h1: string;
  seoTitle: string;
  metaDescription: string;
  // Overrides the card / page-hero description when set.
  shortDescription?: string;
  introBody: string;
  extraFaqs: { q: string; a: string }[];
  related: ServiceKey[];
};

export const SERVICE_SEO: Record<ServiceKey, ServiceSeo> = {
  kitchen: {
    h1: "Kitchen Remodeling in Port Huron, MI",
    seoTitle: "Kitchen Remodeling in Port Huron, MI | Blue Water",
    metaDescription:
      "Kitchen remodeling in Port Huron, St. Clair and Macomb counties, MI: layout improvements, flooring, and finish carpentry. 35 years of experience.",
    shortDescription:
      "Improve the functionality and appearance of your kitchen with layout improvements, flooring, finish carpentry, and kitchen renovation services tailored to your property.",
    introBody:
      "A kitchen remodel usually starts with a practical question: what isn't working? It might be a cramped layout, worn flooring, or cabinets and trim that no longer hold up. Leonard Davis has spent 35 years in construction and remodeling, so he can talk through what's realistic for your space and handle the carpentry, flooring, and finish work. Projects range from targeted updates to larger renovations for homeowners and rental property owners in Port Huron and across St. Clair and Macomb counties.",
    extraFaqs: [
      {
        q: "Do you handle plumbing and electrical in a kitchen remodel?",
        a: "Our kitchen work centers on carpentry, flooring, and finish work. We don't advertise electrical wiring or regulated plumbing, so tell us about any of that when you call and we'll be clear about what we can take on.",
      },
      {
        q: "How do I get an estimate for a kitchen project?",
        a: `${BUSINESS_CALL_TEXT}, or use the estimate form. It helps to describe the layout, what you'd like changed, and whether flooring is included. Pricing depends on the scope and materials, so the more detail you share, the clearer the picture.`,
      },
    ],
    related: ["flooring", "drywallTrim", "bathroom"],
  },
  bathroom: {
    h1: "Bathroom Remodeling in Port Huron, MI",
    seoTitle: "Bathroom Remodeling in Port Huron, MI | Blue Water",
    metaDescription:
      "Bathroom remodeling in Port Huron and St. Clair County, MI, including tile installation, flooring, fixture updates, and finish carpentry.",
    shortDescription:
      "Update your bathroom with tile installation, flooring, finish carpentry, and practical renovation improvements that make better use of your space.",
    introBody:
      "Bathrooms are small rooms with demanding jobs: moisture, daily use, and very little space for mistakes. Blue Water Handyman LLC handles bathroom renovations in Port Huron and across St. Clair and Macomb counties, including tile installation, flooring, fixture updates, and the carpentry and trim that finish the room. Whether you're refreshing a worn bathroom in your own home or updating one in a rental, the aim is a room that works better and holds up. If your plan involves plumbing or electrical changes beyond fixture updates, mention it when you call so expectations are clear from the start.",
    extraFaqs: [
      {
        q: "How do I get an estimate for a bathroom remodel?",
        a: `${BUSINESS_CALL_TEXT}, or send the estimate form with a description of the bathroom, what you'd like changed, and the finishes you have in mind. Pricing depends on scope and materials.`,
      },
      {
        q: "Do you update bathrooms in rental properties?",
        a: "Yes. Landlords and property managers are welcome to call about bathroom updates as well as general maintenance.",
      },
    ],
    related: ["flooring", "drywallTrim", "kitchen"],
  },
  windows: {
    h1: "Window Replacement in Port Huron, MI",
    seoTitle: "Window Replacement in Port Huron, MI | Blue Water",
    metaDescription:
      "Window replacement in Port Huron and St. Clair County, MI, with the trim and carpentry around the opening handled as part of the job.",
    shortDescription:
      "Replace aging or damaged windows and improve the appearance of your home with professional window replacement and surrounding trim work.",
    introBody:
      "Old windows can be drafty, hard to open, or damaged by years of weather. Replacing them also means dealing with what's around them: the opening, the framing, and the interior and exterior trim. Blue Water Handyman LLC replaces windows for homes and commercial buildings in Port Huron and throughout St. Clair County, and handles the surrounding carpentry so the finished job looks clean from inside and out.",
    extraFaqs: [
      {
        q: "Can you replace just a few windows?",
        a: "Yes. Whether you have one problem window or several, call and describe what you have and we'll talk through the work.",
      },
      {
        q: "What affects the cost of window replacement?",
        a: "The number and size of the windows, the type you choose, and the condition of the framing and trim around each opening all play a part. Request an estimate with those details and we'll go over it with you.",
      },
    ],
    related: ["siding", "drywallTrim", "roofing"],
  },
  siding: {
    h1: "Siding Installation & Repair in Port Huron, MI",
    seoTitle: "Siding Installation & Repair in Port Huron, MI | Blue Water",
    metaDescription:
      "Siding installation, replacement, and repair for homes and commercial buildings in Port Huron and St. Clair County, MI.",
    shortDescription:
      "Protect and improve your property's exterior with siding installation, replacement, and repairs for homes and commercial buildings.",
    introBody:
      "Siding does more than set the look of a building. It keeps moisture out of the walls, and damaged or loose siding is worth addressing before water gets behind it. Blue Water Handyman LLC installs, replaces, and repairs siding on homes and commercial buildings in Port Huron and across St. Clair County. Leonard's background building houses, stores, and schools means he pays attention to what's under the siding as well as the surface.",
    extraFaqs: [
      {
        q: "Should I repair or replace damaged siding?",
        a: "It depends on how widespread the damage is and what condition the wall is in underneath. Call us and describe what you're seeing, and we'll talk through whether a repair makes sense or a larger replacement is the better route.",
      },
      {
        q: "What affects the cost of siding work?",
        a: "The size of the area, the type of siding, and any repairs needed to the wall or trim underneath. Request an estimate and we'll go over the details with you.",
      },
    ],
    related: ["windows", "roofing", "decksFences"],
  },
  drywallTrim: {
    h1: "Drywall & Trim in Port Huron, MI",
    seoTitle: "Drywall & Trim Contractor in Port Huron, MI | Blue Water",
    metaDescription:
      "Drywall installation and repair, interior trim, molding, and finish carpentry for homes and businesses in Port Huron and St. Clair County, MI.",
    shortDescription:
      "Restore damaged walls or finish newly renovated spaces with drywall installation, drywall repairs, interior molding, trim, and finish carpentry.",
    introBody:
      "Drywall and trim are the finishing layer of almost every interior project, and they're also the fix for everyday damage: holes, stained sections, cracked seams. Blue Water Handyman LLC handles drywall installation and repair along with baseboards, door and window casing, crown molding, and other finish carpentry for homeowners and businesses in Port Huron and across St. Clair County, whether it's a single patch or a full room.",
    extraFaqs: [
      {
        q: "Can you repair water-damaged drywall?",
        a: "Drywall repairs are part of the work. If the damage came from a leak, the source of the water should be fixed first so the repair lasts. Describe what happened when you call.",
      },
      {
        q: "What kinds of trim work do you do?",
        a: "Baseboards, door and window casing, crown molding, and other interior finish carpentry, for new work or to replace trim that's damaged or outdated.",
      },
    ],
    related: ["kitchen", "bathroom", "flooring"],
  },
  decksFences: {
    h1: "Decks & Fences in Port Huron, MI",
    seoTitle: "Decks & Fences in Port Huron, MI | Blue Water",
    metaDescription:
      "Deck and fence construction, repair, and improvements for homes and properties in Port Huron and St. Clair County, MI.",
    shortDescription:
      "Improve your outdoor living space with deck construction, deck repairs, fence installation, and improvements to existing outdoor structures.",
    introBody:
      "A deck or fence changes how you use your yard, and in Michigan it has to handle snow, rain, and temperature swings. Blue Water Handyman LLC builds decks and fences and repairs or improves existing ones for homeowners and property owners in Port Huron and across St. Clair County. If your deck has loose boards, a wobbly railing, or a fence that's starting to lean, you can have it looked at before it turns into a bigger project.",
    extraFaqs: [
      {
        q: "Can you repair part of a deck or fence without rebuilding it?",
        a: "Repairs and improvements to existing structures are part of the work. Whether a repair is enough depends on the condition of the framing and posts, so describe what you have when you call.",
      },
      {
        q: "What affects the cost of a deck or fence?",
        a: "Size, materials, the layout of the site, and the condition of anything being repaired or replaced. Request an estimate with those details and we'll go over it with you.",
      },
    ],
    related: ["concreteMasonry", "siding", "handyman"],
  },
  roofing: {
    h1: "Roof Repair & Replacement in Port Huron, MI",
    seoTitle: "Roof Repair & Replacement in Port Huron, MI | Blue Water",
    metaDescription:
      "Roof repair, roof leak repair, and roof replacement for homes and commercial buildings in Port Huron and St. Clair County, MI.",
    introBody:
      "A roof problem rarely stays small. A slow leak can damage insulation, drywall, and framing long before a stain shows up. Blue Water Handyman LLC handles roof repairs, roof leak repairs, and full roof replacement on homes and commercial buildings in Port Huron and across St. Clair County. With 35 years around construction, including framing and building, Leonard understands how a roof fits into the structure beneath it.",
    extraFaqs: [
      {
        q: "How do I know whether I need a repair or a full replacement?",
        a: "It depends on the age of the roof, how widespread the problem is, and the condition of what's underneath. Call and describe what you're seeing and we'll talk through the options.",
      },
      {
        q: "What should I tell you about a roof leak?",
        a: "Where inside the building you see water, when it shows up (for example, during heavy rain or snowmelt), and roughly how long it's been happening. That helps narrow down where to look.",
      },
    ],
    related: ["siding", "windows", "propertyMaintenance"],
  },
  flooring: {
    h1: "Hardwood & Laminate Flooring in Port Huron, MI",
    seoTitle: "Hardwood & Laminate Flooring in Port Huron, MI | Blue Water",
    metaDescription:
      "Hardwood, laminate, and ceramic tile flooring installation and replacement for homes and businesses in Port Huron, St. Clair and Macomb counties, MI.",
    introBody:
      "New flooring is one of the most visible upgrades you can make, and the installation matters as much as the material. Blue Water Handyman LLC installs hardwood and laminate flooring and ceramic tile, replaces worn flooring, and handles flooring as part of kitchen, bathroom, and other remodeling projects for homes and businesses in Port Huron and across St. Clair and Macomb counties. The photos on this page show plank flooring installation in progress, including fitting around walls, doorways, and trim.",
    extraFaqs: [
      {
        q: "How do I choose between hardwood, laminate, and tile?",
        a: "It comes down to the room, how much moisture and foot traffic it sees, and your budget. Bring those details to the estimate conversation and we can talk through what makes sense.",
      },
      {
        q: "What affects the cost of a flooring project?",
        a: "The square footage, the material you choose, and the condition of the surface being covered. Request an estimate and we'll go over the details with you.",
      },
    ],
    related: ["kitchen", "bathroom", "drywallTrim"],
  },
  additions: {
    h1: "Framing, Additions & Construction in Port Huron, MI",
    seoTitle: "Framing & Construction in Port Huron, MI | Blue Water",
    metaDescription:
      "Framing, home additions, garages, pole barns, and remodeling-related construction in Port Huron, St. Clair and Macomb counties, MI. 35 years of experience.",
    introBody:
      "Framing and additions are different from a repair: they involve structure and decisions that affect the whole property. Leonard Davis has built houses, stores, and schools over 35 years, and Blue Water Handyman LLC applies that experience to framing, home additions, garages, pole barns, and remodeling-related construction in Port Huron and across St. Clair and Macomb counties. The framing photos on this page show work in progress.",
    extraFaqs: [
      {
        q: "Do you build garages and pole barns?",
        a: "Yes. Garages and pole barns are part of the construction work, along with home additions and other general construction projects.",
      },
      {
        q: "How do I start planning an addition?",
        a: "Call or send the estimate form with what you want to add, how you plan to use the space, and where it would go on the property. We'll follow up to talk through the project.",
      },
    ],
    related: ["concreteMasonry", "drywallTrim", "roofing"],
  },
  handyman: {
    h1: "Handyman Services in Port Huron, MI",
    seoTitle: "Handyman Services in Port Huron, MI | Blue Water",
    metaDescription:
      "Handyman services in Port Huron, St. Clair and Macomb counties, MI: household repairs, honey-do lists, and property improvements for homes and businesses.",
    introBody:
      "Most properties have a running list of small jobs: a door that sticks, trim that's come loose, a section of drywall to patch, a shelf to hang. Blue Water Handyman LLC takes on household repairs and general property improvements for homeowners and businesses in Port Huron and across St. Clair and Macomb counties, and is glad to work through an entire honey-do list in a single visit. No job is too big or too small, and small jobs don't have to wait for a big project to justify a call.",
    extraFaqs: [
      {
        q: "What kinds of small jobs can you do?",
        a: "Everyday household repairs, carpentry, and general maintenance, such as trim, doors, drywall patches, and similar fixes. We don't advertise electrical wiring or regulated plumbing, so mention anything like that when you call.",
      },
      {
        q: "Do you do wallpaper work?",
        a: "Wallpaper can be part of interior projects. Describe the job when you call, including the room and the condition of the walls, and we'll confirm what we can take on.",
      },
      {
        q: "Do you take on very small jobs?",
        a: "Small repairs are part of the work. Call and describe what you need and we'll let you know how we can help.",
      },
    ],
    related: ["drywallTrim", "decksFences", "propertyMaintenance"],
  },
  propertyMaintenance: {
    h1: "Commercial Property Maintenance in Port Huron, MI",
    seoTitle: "Commercial Property Maintenance in Port Huron, MI | Blue Water",
    metaDescription:
      "Commercial and residential property maintenance in Port Huron and St. Clair County, MI: repairs, maintenance inspections, and winterization.",
    shortDescription:
      "Commercial and residential property maintenance in Port Huron and St. Clair County, including maintenance inspections, winterization, and ongoing building upkeep.",
    introBody:
      "Landlords, property managers, and business owners need a contractor who treats upkeep as ongoing work, not a one-time job. Blue Water Handyman LLC provides property maintenance for commercial and residential properties in Port Huron and across St. Clair County, including maintenance inspections, winterization, and routine building repairs. Leonard currently maintains five motels, so he's familiar with the day-to-day demands of keeping a commercial property in working order. Homeowners with maintenance needs are welcome too.",
    extraFaqs: [
      {
        q: "What does a property inspection for maintenance needs involve?",
        a: "It's a walk-through to identify repairs and upkeep items that need attention. It isn't a formal home inspection for a real estate sale.",
      },
      {
        q: "Can I set up ongoing maintenance for a commercial property?",
        a: "Yes. Ongoing maintenance for commercial properties is part of the work. Call and describe the property and what upkeep it needs.",
      },
    ],
    related: ["handyman", "roofing", "siding"],
  },
  concreteMasonry: {
    h1: "Concrete & Masonry in Port Huron, MI",
    seoTitle: "Concrete & Masonry in Port Huron, MI | Blue Water",
    metaDescription:
      "Concrete flatwork, brickwork, and block work for residential and commercial properties in Port Huron and St. Clair County, MI.",
    introBody:
      "Concrete and masonry work sets the base for a lot of projects: walkways, pads, steps, block walls, and brick. Blue Water Handyman LLC handles concrete flatwork, brickwork, and block work for residential and commercial properties in Port Huron and across St. Clair County. It also fits into larger projects like garages, pole barns, and additions.",
    extraFaqs: [
      {
        q: "Can you work on existing brick or block?",
        a: "Brickwork and block work can involve new construction as well as work on existing structures. Describe what you have and we'll talk through it.",
      },
      {
        q: "What affects the cost of concrete work?",
        a: "The size of the area, site preparation, and access. Request an estimate with the dimensions and location and we'll go over the details with you.",
      },
    ],
    related: ["additions", "decksFences", "siding"],
  },
  painting: {
    h1: "Interior & Exterior Painting in Port Huron, MI",
    seoTitle: "Painting Services in Port Huron, MI | Blue Water",
    metaDescription:
      "Interior and exterior painting for homes and commercial properties in Port Huron, St. Clair and Macomb counties, MI, including surface preparation, walls, ceilings, and trim.",
    shortDescription:
      "Interior and exterior painting for homes and commercial properties in Port Huron and St. Clair County, including surface preparation, walls, ceilings, and trim.",
    introBody:
      "Painting is a regular part of the work at Blue Water Handyman LLC, from refreshing a single room to repainting a commercial building exterior. We handle interior and exterior painting for homes, rentals, and commercial properties in Port Huron and across St. Clair and Macomb counties, including surface preparation, walls, ceilings, and trim. The photos on this page show a painted commercial building exterior. If you're updating a property between tenants, painting can be combined with repairs and other upkeep so the work is handled in one place.",
    extraFaqs: [
      {
        q: "How do I get an estimate for a painting project?",
        a: `${BUSINESS_CALL_TEXT}, or use the estimate form. Tell us whether the work is inside or outside, which rooms or surfaces are involved, and the condition of the walls or exterior. Pricing depends on the scope of the work.`,
      },
      {
        q: "Can painting be part of a larger remodel or repair project?",
        a: "Yes. Painting often goes along with kitchen and bathroom updates, drywall and trim work, and property maintenance.",
      },
    ],
    related: ["drywallTrim", "propertyMaintenance", "kitchen"],
  },
  evictionCleanouts: {
    h1: "Eviction Cleanouts in Port Huron, MI",
    seoTitle: "Eviction Cleanouts in Port Huron, MI | Blue Water",
    metaDescription:
      "Eviction and rental property cleanouts for landlords and property managers in Port Huron, St. Clair and Macomb counties, MI: furniture, belongings, and debris removal.",
    shortDescription:
      "Cleanouts for landlords, property managers, and owners, including removal of unwanted furniture, belongings, and debris to prepare a property for its next occupants.",
    introBody:
      "A unit left full of furniture and belongings can't be repaired, painted, or rented until it's cleared. Blue Water Handyman LLC provides eviction and rental property cleanouts for landlords, property managers, and owners in Port Huron and across St. Clair and Macomb counties, including removal of unwanted furniture and belongings and general debris. Cleanouts are physical work done after a property has been legally vacated. We don't handle legal eviction proceedings. Once the property is cleared, repairs, painting, flooring, and general upkeep can follow with the same contractor.",
    extraFaqs: [
      {
        q: "How do I request a cleanout estimate?",
        a: `${BUSINESS_CALL_TEXT}, or use the estimate form. Tell us the type of property, roughly how much needs to be removed, and where it is. Pricing depends on the size of the job.`,
      },
      {
        q: "Do you work with property managers on multiple units?",
        a: "Landlords and property managers are welcome to call about one-time cleanouts or ongoing turnover work. Describe the properties and what you need.",
      },
    ],
    related: ["painting", "propertyMaintenance", "handyman"],
  },
};
