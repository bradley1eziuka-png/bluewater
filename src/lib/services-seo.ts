// ───────────────────────────────────────────────────────────────────────────
// Per-service SEO and page copy: H1, title tag, meta description, intro, planning
// guidance, FAQs, CTA label, and contextual related-service links. Merged into services-data.ts.
//
// Keep claims limited to what the owner confirmed: no prices, free-estimate promises,
// guarantees or warranty terms, timelines, guaranteed response/arrival times, brands, energy-savings
// claims, permit/engineering/inspection responsibility, or regulated electrical/plumbing work.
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
  // Service-specific estimate button label (kept short enough to wrap cleanly on mobile).
  ctaLabel: string;
  // Show the 24-hour service-call note on this page.
  onCall?: boolean;
  // Why customers typically call.
  problems: string[];
  // What shapes the scope and the estimate.
  factors: string[];
  // Optional educational block ("Things to know").
  guide?: { title: string; paragraphs: string[] };
  faqs: { q: string; a: string }[];
  related: ServiceKey[];
  // One line per related service explaining why the two go together (used for contextual links).
  relatedNotes: Partial<Record<ServiceKey, string>>;
};

const START = `${BUSINESS_CALL_TEXT}, or send the free estimate form.`;

export const SERVICE_SEO: Record<ServiceKey, ServiceSeo> = {
  kitchen: {
    h1: "Kitchen Remodeling in Port Huron, MI",
    seoTitle: "Kitchen Remodeling in Port Huron, MI | Blue Water Handyman",
    metaDescription:
      "Kitchen remodeling in Port Huron, MI: layout changes, cabinet and backsplash updates, flooring and finish carpentry. Free estimates.",
    shortDescription:
      "Update a dated or hard-to-use kitchen with layout improvements, cabinet and backsplash work, flooring and finish carpentry from one experienced local contractor.",
    introBody:
      "A kitchen remodel usually starts with a practical question: what isn't working? It might be a cramped layout, worn flooring, or cabinets and trim that no longer hold up. Leonard Davis has spent 35 years in construction and remodeling, so he can talk through what is realistic for your space and handle the carpentry, flooring and finish work himself. Projects range from a cabinet and backsplash refresh to larger renovations for homeowners and rental owners in Port Huron and across St. Clair and Macomb counties.",
    ctaLabel: "Get a Free Kitchen Estimate",
    problems: [
      "A layout that makes cooking, storage or traffic through the room awkward",
      "Worn cabinets, outdated backsplash or damaged flooring",
      "Trim, walls and paint that no longer match the rest of the house",
      "Several updates you would rather have coordinated by one contractor",
    ],
    factors: [
      "How much of the layout changes, and whether walls or openings are affected",
      "Cabinet condition and whether cabinets are refreshed or replaced",
      "Flooring type and square footage",
      "Backsplash area, trim and finishing details",
      "Anything involving plumbing or electrical, which should be raised on your first call",
    ],
    guide: {
      title: "Planning a Kitchen Project",
      paragraphs: [
        "Kitchen projects tend to involve several trades at once: carpentry, flooring, tile, drywall and paint. Having one contractor sequence that work avoids gaps and rework between crews. Photos of the room and a short list of what you want changed make the first conversation much more useful.",
        "Our kitchen work centers on carpentry, flooring and finish work. We don't advertise electrical wiring or regulated plumbing, so tell us about any of that up front and we will be clear about what we can take on.",
      ],
    },
    faqs: [
      {
        q: "Can you handle a full kitchen renovation?",
        a: "Kitchen renovations and layout improvements are part of the work, along with cabinet and backsplash updates, flooring and finish carpentry. Describe what you have in mind and we will talk through how to approach it.",
      },
      {
        q: "Can flooring and painting be part of the same kitchen project?",
        a: "Yes. Flooring, drywall repairs, trim and painting can all be planned together so the room is finished in one project.",
      },
      {
        q: "Do you handle plumbing and electrical in a kitchen remodel?",
        a: "Our kitchen work centers on carpentry, flooring and finish work. We don't advertise electrical wiring or regulated plumbing, so tell us about any of that when you call and we will be clear about what we can take on.",
      },
      {
        q: "What should I tell you when I request a kitchen estimate?",
        a: `${START} It helps to describe the layout, what you would like changed, whether flooring is included, and to share photos if you have them. Pricing depends on the scope and materials.`,
      },
    ],
    related: ["flooring", "drywallTrim", "painting", "bathroom"],
    relatedNotes: {
      flooring: "New flooring is often part of a kitchen update.",
      drywallTrim: "Walls and trim are repaired and finished around new cabinets and backsplash.",
      painting: "A fresh coat of paint finishes the room once the work is done.",
      bathroom: "Planning another room? Bathrooms involve similar tile and finish work.",
    },
  },
  bathroom: {
    h1: "Bathroom Remodeling in Port Huron, MI",
    seoTitle: "Bathroom Remodeling in Port Huron, MI | Blue Water Handyman",
    metaDescription:
      "Bathroom remodeling in Port Huron, MI: tile, flooring, fixture updates and finish carpentry for worn or outdated bathrooms. Free estimates.",
    shortDescription:
      "Refresh a worn or outdated bathroom with tile installation, flooring, fixture updates and finish carpentry that make better use of the space.",
    introBody:
      "Bathrooms are small rooms with demanding jobs: moisture, daily use and very little space for mistakes. Blue Water Handyman LLC handles bathroom renovations in Port Huron and across St. Clair and Macomb counties, including tile installation, flooring, fixture updates and the carpentry and trim that finish the room. The aim is a bathroom that works better and holds up to everyday use.",
    ctaLabel: "Get a Free Bathroom Estimate",
    problems: [
      "Worn, stained or damaged tile, flooring or wall surfaces",
      "Outdated fixtures, vanity or finishes",
      "A cramped layout that could be used more efficiently",
      "Moisture-damaged walls or trim that need to be repaired as part of the update",
    ],
    factors: [
      "The size of the bathroom and how much of it is being updated",
      "Tile type, the area being tiled and the condition of the surface underneath",
      "Whether the flooring, walls or vanity are being replaced",
      "Fixture updates and any layout changes",
      "Anything involving plumbing or electrical beyond fixture updates, which should be raised on your first call",
    ],
    guide: {
      title: "Planning a Bathroom Renovation",
      paragraphs: [
        "In a bathroom the hidden work matters most: a solid surface under the tile and careful finishing around fixtures and edges. Tell us what is bothering you about the room now, whether that is tile, flooring, the vanity or how the space is arranged, and we can talk through what to update and in what order.",
        "If your plan involves plumbing or electrical changes beyond fixture updates, mention it when you call so expectations are clear from the start.",
      ],
    },
    faqs: [
      {
        q: "Do you install tile in bathrooms?",
        a: "Yes. Tile installation is part of the bathroom remodeling work, along with flooring, fixture updates and finish carpentry. Our authentic project photos include a shower floor tile and cement board backer installation.",
      },
      {
        q: "Can you update the flooring and walls at the same time?",
        a: "Yes. Flooring, drywall repairs, trim and painting can be planned together so the room is finished as one project.",
      },
      {
        q: "What should I include when I request a bathroom estimate?",
        a: `${START} Describe the bathroom, what you would like changed and any finishes you have in mind. Photos help. Pricing depends on scope and materials.`,
      },
    ],
    related: ["flooring", "drywallTrim", "painting", "kitchen"],
    relatedNotes: {
      flooring: "Bathroom flooring is often replaced along with tile and fixtures.",
      drywallTrim: "Damaged walls and trim are repaired and finished as part of the renovation.",
      painting: "Painting completes the room after tile and carpentry are finished.",
      kitchen: "Updating the kitchen too? It involves similar flooring and finish work.",
    },
  },
  flooring: {
    h1: "Flooring Installation in Port Huron, MI",
    seoTitle: "Flooring Installation in Port Huron, MI | Blue Water Handyman",
    metaDescription:
      "Hardwood, laminate and ceramic tile flooring installation and replacement for homes and businesses in Port Huron, St. Clair and Macomb counties, MI. Free estimates.",
    shortDescription:
      "Replace worn flooring with professionally installed hardwood, laminate or ceramic tile for a single room, a whole home or a business.",
    introBody:
      "New flooring is one of the most visible upgrades you can make, and the installation matters as much as the material. Blue Water Handyman LLC installs hardwood, laminate and ceramic tile flooring, replaces worn floors, and handles flooring as part of kitchen, bathroom and other remodeling projects for homes and businesses in Port Huron and across St. Clair and Macomb counties. The photos below show plank flooring installation in progress, including fitting around walls, doorways and trim.",
    ctaLabel: "Get a Free Flooring Estimate",
    problems: [
      "Scratched, worn, water-stained or damaged floors",
      "Flooring that no longer suits a remodeled kitchen, bathroom or bedroom",
      "A rental unit that needs durable new flooring between tenants",
      "Uneven transitions between rooms that need to be finished cleanly",
    ],
    factors: [
      "The square footage and how many rooms are involved",
      "The material you choose: hardwood, laminate or ceramic tile",
      "The condition and flatness of the existing floor or subfloor",
      "Removal of old flooring, transitions, baseboards and trim",
    ],
    guide: {
      title: "Hardwood, Laminate or Tile?",
      paragraphs: [
        "Hardwood is real wood that can usually be sanded and refinished over the years, which makes it a long-term choice for living areas and bedrooms. Laminate is a layered, wear-resistant plank that is a practical option for busy rooms and rentals, though it is generally not meant for areas that get standing water. Ceramic tile handles moisture and heavy use well, which is why it is common in bathrooms, kitchens and entries, but it needs a flat, solid surface underneath and feels harder and cooler underfoot.",
        "The right choice comes down to the room, how much moisture and foot traffic it sees, and your budget. Bring those details to the estimate conversation and we can talk through what makes sense. We do not recommend or install specific brands as part of this page, so product selection is part of that conversation.",
      ],
    },
    faqs: [
      {
        q: "What types of flooring do you install?",
        a: "Hardwood, laminate and ceramic tile, for single rooms or whole homes and businesses, as well as flooring replacement and flooring that is part of a larger remodel.",
      },
      {
        q: "How do I choose between hardwood, laminate and tile?",
        a: "It depends on the room, the moisture and foot traffic it sees, and your budget. Describe those details when you request an estimate and we can talk through the options.",
      },
      {
        q: "Can you install flooring as part of a kitchen or bathroom remodel?",
        a: "Yes. Flooring is often planned together with kitchen and bathroom updates, along with the trim and painting that finish the room.",
      },
      {
        q: "What affects the cost of a flooring project?",
        a: `The square footage, the material, the condition of the surface being covered and the removal of existing flooring. ${START} Pricing depends on the scope.`,
      },
    ],
    related: ["kitchen", "bathroom", "drywallTrim", "propertyMaintenance"],
    relatedNotes: {
      kitchen: "Flooring is a major part of most kitchen remodels.",
      bathroom: "Tile and flooring go together in bathroom renovations.",
      drywallTrim: "New floors usually mean new or repaired baseboards and trim.",
      propertyMaintenance: "Landlords and managers can combine flooring with ongoing upkeep.",
    },
  },
  additions: {
    h1: "Home Additions & Framing in Port Huron, MI",
    seoTitle: "Home Additions & Framing in Port Huron, MI | Blue Water",
    metaDescription:
      "Framing, home additions, garages, pole barns and remodeling construction in Port Huron, MI. 35 years of experience. Free estimates.",
    shortDescription:
      "Framing, home additions, garages, pole barns and remodeling-related construction from a contractor with 35 years of building homes, stores and schools.",
    introBody:
      "Framing and additions are different from a repair: they involve structure and decisions that affect the whole property. Leonard Davis has built houses, stores and schools over 35 years, and Blue Water Handyman LLC applies that experience to framing, home additions, garages, pole barns and remodeling-related construction in Port Huron and across St. Clair and Macomb counties. The framing photos below show work in progress.",
    ctaLabel: "Get a Free Construction Estimate",
    problems: [
      "Needing more living, storage or work space than the building offers",
      "A garage or pole barn you want built on your property",
      "Framing needed as part of a remodel, such as new walls or openings",
      "A larger project that needs a contractor who can talk through the scope",
    ],
    factors: [
      "The size and type of the building or addition",
      "How the project connects to the existing structure",
      "Site conditions, access and concrete or foundation requirements",
      "The finishing work that follows framing, such as siding, flooring and drywall",
    ],
    guide: {
      title: "Defining the Scope of a Structural Project",
      paragraphs: [
        "On additions, garages and pole barns, an accurate scope is the foundation of an accurate estimate. Be ready to describe what you want to build, where it will sit on the property, how you plan to use it and what you already have in place, such as plans or approvals.",
        "Larger structural projects often involve plans, permits and inspections. We do not advertise engineering, design, permitting or inspection services, so tell us what you have arranged when you call and we will be clear about who is responsible for what.",
      ],
    },
    faqs: [
      {
        q: "What kinds of construction do you do?",
        a: "Framing, home additions, garages, pole barns and remodeling-related construction for residential and commercial properties.",
      },
      {
        q: "How do I start planning an addition?",
        a: `${START} Tell us what you want to add, how you plan to use the space and where it would go on the property. We will follow up to talk through the project.`,
      },
      {
        q: "Do you handle plans, permits or engineering?",
        a: "We do not advertise design, engineering, permit or inspection services. If your project needs them, mention it when you call so we can discuss who handles each part before work is planned.",
      },
      {
        q: "Can the finishing work be done with the framing?",
        a: "Siding, flooring, drywall, trim and painting are all part of what we do, so finishing work can follow the framing with the same contractor.",
      },
    ],
    related: ["concreteMasonry", "siding", "flooring", "drywallTrim"],
    relatedNotes: {
      concreteMasonry: "Garages and pole barns often start with concrete work.",
      siding: "Exterior walls on an addition are finished with siding.",
      flooring: "New space needs flooring once the structure is complete.",
      drywallTrim: "Drywall and trim finish the interior of an addition.",
    },
  },
  decksFences: {
    h1: "Deck & Fence Contractors in Port Huron, MI",
    seoTitle: "Deck & Fence Contractors in Port Huron, MI | Blue Water",
    metaDescription:
      "Deck building and repair and fence installation and repair for homes and properties in Port Huron and St. Clair County, MI. Free estimates.",
    shortDescription:
      "Build new decks and fences or repair loose boards, wobbly railings and leaning posts on existing outdoor structures.",
    introBody:
      "A deck or fence changes how you use your yard, and in Michigan it has to handle snow, rain and temperature swings. Blue Water Handyman LLC builds decks and fences and repairs or improves existing ones for homeowners and property owners in Port Huron and across St. Clair County. If your deck has loose boards or a wobbly railing, or a fence is starting to lean, you can have it looked at before it turns into a bigger project.",
    ctaLabel: "Get a Free Deck or Fence Estimate",
    problems: [
      "Loose, rotted or damaged deck boards and railings",
      "A fence that leans, sags or has failed sections",
      "Wanting a new deck or fence for privacy, safety or extra outdoor space",
      "An older structure that needs improvements rather than a rebuild",
    ],
    factors: [
      "The dimensions and layout of the deck or fence line",
      "The material you choose",
      "Site conditions, grade and access",
      "The condition of existing framing, posts and footings if you are repairing",
      "How the structure will be used",
    ],
    guide: {
      title: "Repair or Rebuild?",
      paragraphs: [
        "Whether a repair is enough depends on the condition of the framing and posts, not just the surface boards. A deck with sound framing and a few damaged boards is a different project from one with failing supports. Describe what you see, share photos if you can, and we will talk through whether repairs or a larger rebuild make sense.",
      ],
    },
    faqs: [
      {
        q: "Do you build new decks and fences?",
        a: "Yes. We build new decks and fences and repair or improve existing ones for homes and commercial properties.",
      },
      {
        q: "Can you repair part of a deck or fence without rebuilding it?",
        a: "Often, yes. Whether a repair is enough depends on the condition of the framing and posts, so describe what you have when you call.",
      },
      {
        q: "What affects the cost of a deck or fence?",
        a: `Size, materials, the layout of the site and the condition of anything being repaired or replaced. ${START} Pricing depends on the scope.`,
      },
    ],
    related: ["concreteMasonry", "siding", "handyman"],
    relatedNotes: {
      concreteMasonry: "Patios, walkways and pads pair naturally with a new deck.",
      siding: "Exterior repairs can be handled alongside deck work.",
      handyman: "Smaller outdoor repairs can join a combined repair list.",
    },
  },
  painting: {
    h1: "Interior & Exterior Painting in Port Huron, MI",
    seoTitle: "Interior & Exterior Painters in Port Huron, MI | Blue Water",
    metaDescription:
      "Interior and exterior painting for homes and commercial properties in Port Huron, MI, including surface preparation, walls, ceilings and trim. Free estimates.",
    shortDescription:
      "Interior and exterior painting for homes and commercial properties, including surface preparation, walls, ceilings and trim.",
    introBody:
      "Painting is a regular part of the work at Blue Water Handyman LLC, from refreshing a single room to repainting a commercial building exterior. We paint the inside and outside of homes, rentals and commercial properties in Port Huron and across St. Clair and Macomb counties, including surface preparation, walls, ceilings and trim. The project photos on this page show painted commercial exteriors and exterior trim. If you are updating a property between tenants, painting can be combined with repairs and other upkeep so the work is handled in one place.",
    ctaLabel: "Get a Free Painting Estimate",
    problems: [
      "Faded, peeling or stained walls and exterior surfaces",
      "A room or building that needs a fresh look after repairs or renovation",
      "A rental unit that needs repainting before the next tenant",
      "A commercial exterior, walkway or trim that needs to be refreshed",
    ],
    factors: [
      "Whether the work is interior, exterior or both",
      "The number of rooms or the size of the exterior",
      "Surface condition and the preparation it needs",
      "Walls, ceilings and trim, and any repairs needed before painting",
    ],
    guide: {
      title: "Why Preparation Matters",
      paragraphs: [
        "A good paint job depends on what happens before the first coat: repairing damaged drywall and trim, cleaning and preparing surfaces, and making sure the area is ready. Painting often goes along with drywall repair, trim work and property maintenance, which is why handling it with a contractor who does all of that can keep a project simpler.",
      ],
    },
    faqs: [
      {
        q: "Do you paint both interiors and exteriors?",
        a: "Yes. We handle interior and exterior painting for homes, rentals and commercial properties, including walls, ceilings, trim and surface preparation.",
      },
      {
        q: "Can painting be part of a larger remodel or repair project?",
        a: "Yes. Painting often goes with kitchen and bathroom updates, drywall and trim work, and rental turnovers, and can be scheduled as part of the same project.",
      },
      {
        q: "What should I tell you to get a painting estimate?",
        a: `${START} Tell us whether the work is inside or outside, which rooms or surfaces are involved and the condition of the walls or exterior. Pricing depends on the scope.`,
      },
    ],
    related: ["drywallTrim", "propertyMaintenance", "kitchen", "evictionCleanouts"],
    relatedNotes: {
      drywallTrim: "Patched walls and new trim are painted to match.",
      propertyMaintenance: "Landlords and businesses can pair painting with ongoing upkeep.",
      kitchen: "Kitchen updates are finished with fresh paint.",
      evictionCleanouts: "Painting often follows a rental cleanout.",
    },
  },
  handyman: {
    h1: "Home Repair & Handyman Services in Port Huron, MI",
    seoTitle: "Home Repair & Handyman Services in Port Huron, MI | Blue Water",
    metaDescription:
      "Home repair and handyman services in Port Huron, MI: small repairs, minor carpentry, honey-do lists. Free estimates, 24-hour service calls.",
    shortDescription:
      "Small household repairs, minor carpentry, damaged trim, drywall patches and combined honey-do lists, handled by one contractor.",
    introBody:
      "Most properties have a running list of small jobs: a door that sticks, trim that has come loose, a section of drywall to patch, a shelf to hang. Blue Water Handyman LLC takes on household repairs and general property improvements for homeowners and businesses in Port Huron and across St. Clair and Macomb counties, and is glad to work through an entire honey-do list at once. Small jobs do not have to wait for a big project to justify a call.",
    ctaLabel: "Get a Free Repair Estimate",
    onCall: true,
    problems: [
      "A growing list of small repairs that never gets done",
      "Damaged or loose trim, a sticking door or a hole in the drywall",
      "Minor carpentry around the house or a small business",
      "Repairs a landlord needs handled between tenants",
    ],
    factors: [
      "How many items are on the list and how large each one is",
      "The materials needed and whether anything must be matched or replaced",
      "Access and the condition of the surrounding surfaces",
      "Whether the work should be combined into one visit",
    ],
    guide: {
      title: "Send the Whole List",
      paragraphs: [
        "Combining repairs usually makes more sense than calling for each one separately. List everything you can think of, big and small, and describe where each job is. We will talk through how to handle it together. We do not advertise electrical wiring or regulated plumbing work, so mention anything like that when you call.",
      ],
    },
    faqs: [
      {
        q: "What kinds of small jobs can you do?",
        a: "Everyday household repairs and general maintenance, such as trim, doors, drywall patches and minor carpentry, along with property improvements for homes and businesses.",
      },
      {
        q: "Can you work through a whole honey-do list?",
        a: "Yes. Many customers send a full list of small repairs and have them handled together. Describe each item when you call or send the estimate form.",
      },
      {
        q: "Do you do wallpaper work?",
        a: "Wallpaper can be part of interior projects. Describe the room and the condition of the walls when you call and we will confirm what we can take on.",
      },
      {
        q: "Do you do electrical or plumbing repairs?",
        a: "We don't advertise electrical wiring or regulated plumbing work. Mention any such needs when you call so we can be clear about what we can take on.",
      },
      {
        q: "Do you offer 24-hour service calls for urgent repairs?",
        a: "Yes. Blue Water Handyman LLC offers 24-hour service calls by phone. Call either number and describe the problem. We can't guarantee a specific arrival time, and larger projects are scheduled during regular business hours.",
      },
    ],
    related: ["drywallTrim", "painting", "decksFences", "propertyMaintenance"],
    relatedNotes: {
      drywallTrim: "Drywall patches and trim repairs are common handyman jobs.",
      painting: "Repairs are often followed by touch-up or full repainting.",
      decksFences: "Loose deck boards and fence repairs can join the list.",
      propertyMaintenance: "Landlords and businesses can arrange larger or recurring upkeep.",
    },
  },
  windows: {
    h1: "Window Replacement in Port Huron, MI",
    seoTitle: "Window Replacement in Port Huron, MI | Blue Water Handyman",
    metaDescription:
      "Window replacement in Port Huron, MI with the framing and trim around each opening handled as part of the job. Single windows or multiple openings. Free estimates.",
    shortDescription:
      "Replace aging or damaged windows, one opening or many, with the framing and trim around each opening handled as part of the job.",
    introBody:
      "Old windows can be drafty, hard to open or damaged by years of weather. Replacing them also means dealing with what is around them: the opening, the framing, and the interior and exterior trim. Blue Water Handyman LLC replaces windows for homes and commercial buildings in Port Huron and throughout St. Clair County, and handles the surrounding carpentry so the finished job looks clean from inside and out.",
    ctaLabel: "Get a Free Window Estimate",
    onCall: true,
    problems: [
      "Windows that stick, will not stay open or no longer close properly",
      "Cracked, broken or weather-damaged windows",
      "Damaged framing or rotted trim around an opening",
      "Wanting to replace a single problem window or several at once",
    ],
    factors: [
      "The number and size of the windows",
      "The type of window you choose",
      "The condition of the framing and trim around each opening",
      "Interior and exterior finishing, including siding or brick around the window",
    ],
    guide: {
      title: "What Replacement Involves",
      paragraphs: [
        "Replacing a window is more than swapping the glass. The opening has to be sound, the new window set and sealed properly, and the trim finished inside and out. Our project photos include a new window set in a brick wall and a window installed with siding work. We make no promises about energy savings, since results depend on the window you choose and the rest of the building.",
      ],
    },
    faqs: [
      {
        q: "Can you replace just one or two windows?",
        a: "Yes. Whether you have one problem window or several openings, describe what you have and we will talk through the work.",
      },
      {
        q: "Do you handle the trim around the window?",
        a: "Yes. Opening and framing repairs and interior and exterior trim are part of the work, so the finished window looks clean.",
      },
      {
        q: "What affects the cost of window replacement?",
        a: `The number and size of the windows, the type you choose and the condition of the framing and trim around each opening. ${START}`,
      },
      {
        q: "Do you offer 24-hour service calls for a broken window?",
        a: "Yes. We offer 24-hour service calls by phone. Describe the damage when you call. We can't guarantee a specific arrival time, and planned window replacements are scheduled during regular business hours.",
      },
    ],
    related: ["siding", "drywallTrim", "roofing"],
    relatedNotes: {
      siding: "New windows often meet new or repaired siding.",
      drywallTrim: "Interior casing and drywall are finished around the opening.",
      roofing: "Planning other exterior work? Roof repairs are handled too.",
    },
  },
  siding: {
    h1: "Siding Installation & Repair in Port Huron, MI",
    seoTitle: "Siding Installation & Repair in Port Huron, MI | Blue Water",
    metaDescription:
      "Siding installation, replacement and repair for homes and commercial buildings in Port Huron and St. Clair County, MI. Free estimates.",
    shortDescription:
      "Repair damaged siding or replace it for homes and commercial buildings, with the trim and carpentry around it handled together.",
    introBody:
      "Siding does more than set the look of a building. It keeps moisture out of the walls, and damaged or loose siding is worth addressing before water gets behind it. Blue Water Handyman LLC installs, replaces and repairs siding on homes and commercial buildings in Port Huron and across St. Clair County. Leonard's background building houses, stores and schools means he pays attention to what is under the siding as well as the surface. The photos below show vinyl siding and house wrap installation.",
    ctaLabel: "Get a Free Siding Estimate",
    onCall: true,
    problems: [
      "Cracked, warped, loose or missing siding",
      "Water getting behind siding or into the wall",
      "Wanting to update the exterior of a home or commercial building",
      "Siding that has to be removed or repaired for a window or addition project",
    ],
    factors: [
      "The size of the area and whether the work is a repair or a full replacement",
      "The type of siding",
      "The condition of the wall, sheathing and trim underneath",
      "Access and the number of openings, corners and details",
    ],
    guide: {
      title: "Repair or Replace?",
      paragraphs: [
        "A few damaged pieces can often be repaired. When damage is widespread, or moisture has affected the wall underneath, replacing larger sections is usually the better route. The condition of what is behind the siding is often what decides it, so describe what you are seeing and send photos if you can.",
      ],
    },
    faqs: [
      {
        q: "Should I repair or replace damaged siding?",
        a: "It depends on how widespread the damage is and what condition the wall is in underneath. Describe what you are seeing and we will talk through whether a repair or a larger replacement makes sense.",
      },
      {
        q: "Do you install siding on commercial buildings?",
        a: "Yes. We install, replace and repair siding on both homes and commercial buildings.",
      },
      {
        q: "What affects the cost of siding work?",
        a: `The size of the area, the type of siding and any repairs needed to the wall or trim underneath. ${START}`,
      },
      {
        q: "Can I call after hours about storm-damaged siding?",
        a: "Yes. We offer 24-hour service calls by phone. Describe the damage and we will talk through next steps. We can't guarantee a specific arrival time, and larger siding projects are scheduled during regular business hours.",
      },
    ],
    related: ["windows", "roofing", "additions", "decksFences"],
    relatedNotes: {
      windows: "Siding and windows are often replaced together.",
      roofing: "Roof and siding repairs protect the same building envelope.",
      additions: "Additions need exterior walls finished with siding.",
      decksFences: "Deck and fence work often accompanies exterior updates.",
    },
  },
  drywallTrim: {
    h1: "Drywall Repair & Trim in Port Huron, MI",
    seoTitle: "Drywall Repair & Trim in Port Huron, MI | Blue Water",
    metaDescription:
      "Drywall repair and installation, baseboards, molding and finish carpentry for homes and businesses in Port Huron, MI. Free estimates.",
    shortDescription:
      "Repair damaged walls or finish renovated spaces with drywall installation, patching, baseboards, molding and finish carpentry.",
    introBody:
      "Drywall and trim are the finishing layer of almost every interior project, and they are also the fix for everyday damage: holes, stained sections, cracked seams. Blue Water Handyman LLC handles drywall installation and repair along with baseboards, door and window casing, crown molding and other finish carpentry for homeowners and businesses in Port Huron and across St. Clair County, whether it is a single patch or a full room.",
    ctaLabel: "Get a Free Drywall & Trim Estimate",
    onCall: true,
    problems: [
      "Holes, dents, cracks or stained sections in walls and ceilings",
      "Damaged, missing or outdated baseboards, casing or molding",
      "New walls or rooms that need to be finished",
      "Wall damage after a repair or a leak has been fixed",
    ],
    factors: [
      "The size and number of repairs, or the size of the new walls",
      "Ceiling height and access",
      "The type and amount of trim",
      "Painting or finishing that follows",
    ],
    guide: {
      title: "Fix the Cause First",
      paragraphs: [
        "If damaged drywall came from a leak, the source of the water should be fixed first so the repair lasts. Describe what happened when you call. Drywall repair and trim work are usually followed by painting, so the finished surface matches the rest of the room.",
      ],
    },
    faqs: [
      {
        q: "Can you repair water-damaged drywall?",
        a: "Drywall repair is part of the work. If the damage came from a leak, the source of the water should be fixed first so the repair lasts. Describe what happened when you call.",
      },
      {
        q: "What kinds of trim work do you do?",
        a: "Baseboards, door and window casing, crown molding and other interior finish carpentry, for new work or to replace trim that is damaged or outdated.",
      },
      {
        q: "Can you paint after the repair?",
        a: "Yes. Painting is part of what we do, so patched walls and new trim can be finished to match the rest of the room.",
      },
      {
        q: "Do you offer 24-hour service calls for urgent drywall damage?",
        a: "Yes. We offer 24-hour service calls by phone. Call and describe the damage. We can't guarantee a specific arrival time, and planned drywall and trim projects are scheduled during regular business hours.",
      },
    ],
    related: ["painting", "handyman", "kitchen", "bathroom"],
    relatedNotes: {
      painting: "Patched drywall and new trim are painted to match.",
      handyman: "Small drywall patches fit into a combined repair list.",
      kitchen: "Kitchen remodels depend on clean drywall and trim.",
      bathroom: "Bathroom renovations include wall repairs and trim.",
    },
  },
  roofing: {
    h1: "Roof Repair & Replacement in Port Huron, MI",
    seoTitle: "Roof Repair & Replacement in Port Huron, MI | Blue Water",
    metaDescription:
      "Roof repair, roof leak repair and replacement for homes and commercial buildings in Port Huron, MI. Free estimates, 24-hour service calls.",
    shortDescription:
      "Roof repair, roof leak repair and roof replacement for homes and commercial buildings.",
    introBody:
      "A roof problem rarely stays small. A slow leak can damage insulation, drywall and framing long before a stain shows up. Blue Water Handyman LLC handles roof repairs, roof leak repairs and full roof replacement on homes and commercial buildings in Port Huron and across St. Clair County. With 35 years around construction, including framing and building, Leonard understands how a roof fits into the structure beneath it. The photo below shows shingle replacement in progress.",
    ctaLabel: "Get a Free Roofing Estimate",
    onCall: true,
    problems: [
      "A leak or water stain on a ceiling or wall",
      "Missing, curled or damaged shingles",
      "An older roof showing widespread wear",
      "Wanting to know whether a repair or replacement makes more sense",
    ],
    factors: [
      "The size and pitch of the roof",
      "Whether the work is a repair or a full replacement",
      "The condition of the roof deck and what is underneath",
      "Access and the number of layers or details to work around",
    ],
    guide: {
      title: "Repair or Full Replacement?",
      paragraphs: [
        "The answer depends on the age of the roof, how widespread the problem is and the condition of what is underneath. A localized leak or a few damaged shingles is a different job from an aging roof with problems throughout. Tell us where inside the building you see water, when it shows up (for example during heavy rain or snowmelt) and roughly how long it has been happening. That helps narrow down where to look.",
      ],
    },
    faqs: [
      {
        q: "How do I know whether I need a repair or a full replacement?",
        a: "It depends on the age of the roof, how widespread the problem is and the condition of what is underneath. Describe what you are seeing and we will talk through the options.",
      },
      {
        q: "What should I tell you about a roof leak?",
        a: "Where inside the building you see water, when it shows up, and roughly how long it has been happening. Photos of the ceiling or roof help.",
      },
      {
        q: "Do you work on commercial roofs?",
        a: "Roof repair and replacement are available for homes and commercial buildings. Describe the building and what you are seeing when you call.",
      },
      {
        q: "Can I call about an urgent roof leak outside business hours?",
        a: "Yes. Blue Water Handyman LLC offers 24-hour service calls by phone, so you can call about an urgent leak at any hour. We can't guarantee a specific arrival time. Describe what you are seeing and we will talk through next steps.",
      },
    ],
    related: ["siding", "windows", "drywallTrim"],
    relatedNotes: {
      siding: "Roof and siding repairs protect the same building envelope.",
      windows: "Leaks sometimes come from around windows as well as the roof.",
      drywallTrim: "Ceilings and walls damaged by a leak can be repaired afterward.",
    },
  },
  propertyMaintenance: {
    h1: "Commercial Property Maintenance in Port Huron, MI",
    seoTitle: "Commercial Property Maintenance in Port Huron, MI | Blue Water",
    metaDescription:
      "Commercial and rental property maintenance for landlords and business owners in Port Huron, MI. Free estimates, 24-hour service calls.",
    shortDescription:
      "Repairs, upkeep and winterization for landlords, property managers, motel and commercial property owners and rental investors.",
    introBody:
      "Landlords, property managers and business owners need a contractor who treats upkeep as ongoing work, not a one-time job. Blue Water Handyman LLC provides property maintenance for commercial and residential properties in Port Huron and across St. Clair County, including maintenance inspections, winterization and routine building repairs. Leonard currently maintains five motels, so he is familiar with the day-to-day demands of keeping a commercial property in working order. Homeowners with maintenance needs are welcome too.",
    ctaLabel: "Request a Free Maintenance Quote",
    onCall: true,
    problems: [
      "Repairs piling up across a rental, motel or commercial building",
      "Units that need to be repaired, painted and made ready between tenants",
      "Seasonal needs such as winterization",
      "Wanting a contractor who understands landlord and commercial property needs",
    ],
    factors: [
      "The number and type of properties or units",
      "Whether the work is one-time repairs or recurring upkeep",
      "The age and condition of the building",
      "How quickly work needs to be coordinated with tenants or guests",
    ],
    guide: {
      title: "One-Time Projects or Ongoing Maintenance",
      paragraphs: [
        "A one-time project means a defined set of repairs or a turnover, quoted for that work. Ongoing maintenance means regular upkeep for a property over time. We discuss the right approach case by case: describe the property, what upkeep it needs and how often. We do not publish fixed service plans or guaranteed response times, so scope and availability are agreed when you talk with us.",
        "This service is built for landlords, property management companies, motel and hotel owners, commercial property owners and rental investors. The work can include repairs, painting, flooring, drywall and trim, general handyman tasks and cleanouts between tenants.",
      ],
    },
    faqs: [
      {
        q: "Do you work with landlords and property managers?",
        a: "Yes. Landlords, property managers, motel and commercial property owners and rental investors can call about one-time repairs, turnover work or ongoing maintenance.",
      },
      {
        q: "Can I set up ongoing maintenance for a commercial property?",
        a: "Yes. Ongoing maintenance for commercial properties is part of the work. Describe the property and the upkeep it needs, and we will discuss how to handle it.",
      },
      {
        q: "What does a property inspection for maintenance needs involve?",
        a: "It is a walk-through to identify repairs and upkeep items that need attention. It is not a formal home inspection for a real estate sale.",
      },
      {
        q: "What experience do you have with commercial properties?",
        a: "Leonard has worked on homes, stores and schools over a 35-year career and currently maintains five motels.",
      },
      {
        q: "Are you available outside business hours for property issues?",
        a: "Yes. Blue Water Handyman LLC offers 24-hour service calls and wants to be on call around the clock for urgent property issues. Call either number and describe the situation. We can't guarantee a specific arrival time, and routine maintenance and projects are scheduled during regular business hours.",
      },
    ],
    related: ["evictionCleanouts", "painting", "flooring", "drywallTrim", "handyman"],
    relatedNotes: {
      evictionCleanouts:
        "Clear out a unit after it has been legally vacated, before repairs begin.",
      painting: "Repainting is a core part of preparing a unit for its next occupants.",
      flooring: "Replace worn flooring between tenants.",
      drywallTrim: "Patch walls and replace damaged trim before repainting.",
      handyman: "Everyday repairs can be handled in the same visit.",
    },
  },
  concreteMasonry: {
    h1: "Concrete & Masonry in Port Huron, MI",
    seoTitle: "Concrete & Masonry in Port Huron, MI | Blue Water",
    metaDescription:
      "Concrete flatwork, brickwork and block work for residential and commercial properties in Port Huron and St. Clair County, MI. Free estimates.",
    shortDescription:
      "Concrete flatwork, brickwork and block work for residential and commercial properties.",
    introBody:
      "Concrete and masonry work sets the base for a lot of projects. Blue Water Handyman LLC handles concrete flatwork, brickwork and block work for residential and commercial properties in Port Huron and across St. Clair County. It also fits into larger projects such as garages, pole barns and additions. The photo on this page shows a patio with a curved seating wall.",
    ctaLabel: "Get a Free Concrete Estimate",
    problems: [
      "A walkway, patio or pad that is cracked, uneven or worn out",
      "Wanting new flatwork for a garage, shed or outdoor space",
      "Brick or block that needs repair or new construction",
      "Concrete needed to support a deck, addition or pole barn project",
    ],
    factors: [
      "The size of the area and the thickness required",
      "Site preparation, grading and access",
      "Whether the work is new construction or repair of existing brick or block",
      "The finish you want",
    ],
    faqs: [
      {
        q: "What concrete and masonry work do you do?",
        a: "Concrete flatwork, brickwork and block work for residential and commercial properties. Describe the project and we will talk through what is involved.",
      },
      {
        q: "Can you work on existing brick or block?",
        a: "Brickwork and block work can involve new construction as well as work on existing structures. Describe what you have and we will talk through it.",
      },
      {
        q: "What affects the cost of concrete work?",
        a: `The size of the area, site preparation and access. ${START} Share dimensions and the location if you can.`,
      },
    ],
    related: ["additions", "decksFences", "siding"],
    relatedNotes: {
      additions: "Garages, pole barns and additions often begin with concrete.",
      decksFences: "Pair a patio or walkway with a new deck or fence.",
      siding: "Exterior projects can be combined with siding work.",
    },
  },
  evictionCleanouts: {
    h1: "Eviction & Rental Property Cleanouts in Port Huron, MI",
    seoTitle: "Eviction & Rental Cleanouts in Port Huron, MI | Blue Water",
    metaDescription:
      "Eviction and rental cleanouts for landlords and property managers in Port Huron, MI: furniture, belongings and debris removal. Free quotes.",
    shortDescription:
      "Cleanouts for landlords, property managers and owners, including removal of unwanted furniture, belongings and debris after a property has been legally vacated.",
    introBody:
      "A unit left full of furniture and belongings cannot be repaired, painted or rented until it has been cleared. Blue Water Handyman LLC provides rental property and eviction cleanouts for landlords, property managers and owners in Port Huron and across St. Clair and Macomb counties, including removal of unwanted furniture, belongings and general debris. Cleanouts are physical work done after a property has been legally vacated or the work has been authorized by the owner. Once the property is clear, repairs, painting, flooring and general upkeep can follow with the same contractor.",
    ctaLabel: "Request a Free Cleanout Quote",
    problems: [
      "A rental unit left full of furniture, belongings and debris",
      "A property that must be cleared before repairs can begin",
      "A turnover that needs to move quickly from cleanout to repairs and painting",
      "Wanting one contractor for both the cleanout and the work that follows",
    ],
    factors: [
      "The type of property and roughly how much needs to be removed",
      "Access, such as stairs, parking and doorways",
      "The condition of the property",
      "Whether repairs, painting or flooring will follow",
    ],
    guide: {
      title: "What We Do and What We Don't",
      paragraphs: [
        "We provide the physical cleanout of a property after it has been legally vacated or the owner has authorized the work. We do not handle legal eviction proceedings, remove occupants, or decide who is entitled to disputed belongings; those matters belong to the property owner and the courts. Tell us the type of property, roughly how much needs to be removed and where it is.",
        "After a cleanout, a unit often needs drywall and trim repairs, fresh paint, new flooring and general maintenance before it can be rented again. Those services are available from the same contractor.",
      ],
    },
    faqs: [
      {
        q: "Do you handle the legal eviction process?",
        a: "No. We provide the physical cleanout after a property has been legally vacated or the work has been authorized by the owner. Legal eviction proceedings are handled by the property owner and the courts.",
      },
      {
        q: "Who is this service for?",
        a: "Landlords, property managers and property owners who need a rental or other property cleared out and prepared for its next occupants.",
      },
      {
        q: "Can repairs and painting follow the cleanout?",
        a: "Yes. Handyman repairs, painting, flooring and general property maintenance are part of what we do, so turnover work can be handled together.",
      },
      {
        q: "How do I request a cleanout estimate?",
        a: `${START} Tell us the type of property, roughly how much needs to be removed and where it is. Pricing depends on the size of the job.`,
      },
    ],
    related: ["propertyMaintenance", "painting", "flooring", "handyman"],
    relatedNotes: {
      propertyMaintenance: "Ongoing upkeep for landlords, managers and commercial owners.",
      painting: "Repaint the unit after the cleanout and repairs.",
      flooring: "Replace worn or damaged flooring before the next tenant.",
      handyman: "Handle small repairs on the same visit.",
    },
  },
};
