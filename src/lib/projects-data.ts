// ───────────────────────────────────────────────────────────────────────────
// Authentic project portfolio for Blue Water Handyman LLC.
//
// Every entry here is a real client-supplied project photo or video. AI-generated
// illustrative imagery NEVER belongs in this file (see services-data.ts).
//
// To add a project: copy an entry below, drop optimized WebP files into
// public/images/projects/ (a ~1400px-wide full image, plus a ~720px "-sm" thumb for
// the cover), and add it to PROJECTS. The gallery page, homepage showcase, and
// service-page "related projects" all read from this list: no component changes.
//
// Rules for entries: describe only what is visible. No customer names, street
// addresses, cities, dates, prices, or scope claims. Strip EXIF/GPS from every file.
// ───────────────────────────────────────────────────────────────────────────

import type { ServiceKey } from "@/config";

export type GalleryCategory =
  "kitchens-baths" | "flooring" | "exterior" | "construction" | "commercial";

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: "kitchens-baths", label: "Kitchens & Baths" },
  { id: "flooring", label: "Flooring" },
  { id: "exterior", label: "Exterior & Outdoor" },
  { id: "construction", label: "Construction & Carpentry" },
  { id: "commercial", label: "Commercial & Maintenance" },
];

export type ProjectImage = {
  src: string; // ~1400px-wide image, loaded only when the project is opened
  thumb?: string; // ~720px thumbnail (required on the first image: used for cards)
  width: number;
  height: number;
  thumbWidth?: number;
  thumbHeight?: number;
  alt: string;
  caption?: string;
  position?: string; // object-position when cropped to a card
};

export type ProjectVideo = {
  src: string;
  poster: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  duration: number; // seconds
};

export type BeforeAfter = {
  before: Pick<ProjectImage, "src" | "width" | "height" | "alt">;
  after: Pick<ProjectImage, "src" | "width" | "height" | "alt">;
  beforeLabel: string;
  afterLabel: string;
  note: string;
};

export type Project = {
  id: string;
  title: string;
  categories: GalleryCategory[];
  services: ServiceKey[];
  description: string;
  images: ProjectImage[]; // images[0] is the cover
  video?: ProjectVideo;
  beforeAfter?: BeforeAfter;
  // 1–9: position in the homepage "Our Work" showcase. Omit to keep it gallery-only.
  showcase?: number;
};

// Explicit "Before & After" presentation is switched off until the business owner confirms
// the kitchen and bedroom pairs. The pair data stays on each project; set this to true to restore it.
export const BEFORE_AFTER_ENABLED = false;
export const hasBeforeAfter = (p: Project): boolean =>
  BEFORE_AFTER_ENABLED && Boolean(p.beforeAfter);

export const PROJECTS: Project[] = [
  {
    id: "kitchen-cabinet-refresh",
    title: "Kitchen Cabinet & Backsplash Refresh",
    categories: ["kitchens-baths"],
    services: ["kitchen"],
    showcase: 1,
    description:
      "Original oak cabinets updated with gray paint, plus a new metal-look backsplash and butcher-block countertop. Photographed while the project was still in progress.",
    images: [
      {
        src: "/images/projects/kitchen-cabinet-refresh-01.webp",
        thumb: "/images/projects/kitchen-cabinet-refresh-01-sm.webp",
        width: 1400,
        height: 1050,
        thumbWidth: 720,
        thumbHeight: 540,
        alt: "Kitchen with painted gray cabinets, a patterned backsplash, a butcher-block countertop, and a black faucet",
        caption:
          "Painted cabinets, new backsplash, and butcher-block countertop (work in progress)",
        position: "center 40%",
      },
      {
        src: "/images/projects/kitchen-cabinet-refresh-02.webp",
        width: 1400,
        height: 1050,
        alt: "Kitchen counter with gray cabinets, a metal-look backsplash, a double sink, and wood-look plank flooring",
        caption: "Another view of the updated kitchen",
      },
      {
        src: "/images/projects/kitchen-cabinet-refresh-03.webp",
        width: 1400,
        height: 1050,
        alt: "Kitchen under renovation with teal walls, original oak upper cabinets, and a newly painted gray pantry cabinet",
        caption: "Cabinet painting underway",
      },
      {
        src: "/images/projects/kitchen-cabinet-refresh-04.webp",
        width: 1400,
        height: 1050,
        alt: "Kitchen with teal walls and original oak upper cabinets before the cabinets were painted",
        caption: "Original oak cabinets",
      },
    ],
    beforeAfter: {
      before: {
        src: "/images/projects/kitchen-cabinet-refresh-04.webp",
        width: 1400,
        height: 1050,
        alt: "Kitchen with teal walls and original oak upper cabinets before the cabinets were painted",
      },
      after: {
        src: "/images/projects/kitchen-cabinet-refresh-01.webp",
        width: 1400,
        height: 1050,
        alt: "Kitchen with painted gray cabinets, a patterned backsplash, a butcher-block countertop, and a black faucet",
      },
      beforeLabel: "Before",
      afterLabel: "After",
      note: "Same kitchen at two stages. The After photo was taken while the project was still in progress.",
    },
  },
  {
    id: "lower-level-renovation",
    title: "Lower-Level Renovation: Flooring, Stairs & Cabinetry",
    categories: ["construction", "flooring"],
    services: ["flooring", "additions", "drywallTrim"],
    showcase: 3,
    description:
      "Plank flooring, a new staircase with wood railing, trimmed columns, and white kitchenette cabinetry. Photographed while the work was in progress.",
    images: [
      {
        src: "/images/projects/lower-level-renovation-01.webp",
        thumb: "/images/projects/lower-level-renovation-01-sm.webp",
        width: 1400,
        height: 1050,
        thumbWidth: 720,
        thumbHeight: 540,
        alt: "Lower-level room with white trimmed columns, a new staircase with a wood railing, and white cabinets in the background, work in progress",
        caption: "Trimmed columns, new staircase, and cabinetry (work in progress)",
      },
      {
        src: "/images/projects/lower-level-renovation-02.webp",
        width: 1400,
        height: 1050,
        alt: "New wood staircase with railing beside a freshly trimmed doorway in a renovated lower level",
        caption: "Staircase with new railing",
      },
      {
        src: "/images/projects/lower-level-renovation-03.webp",
        width: 1200,
        height: 1600,
        alt: "Straight staircase with wood railing and balusters above new plank flooring",
        caption: "Staircase and plank flooring",
      },
      {
        src: "/images/projects/lower-level-renovation-04.webp",
        width: 1400,
        height: 1050,
        alt: "White cabinets with a marble-look countertop and a recessed ceiling light in a renovation in progress",
        caption: "Cabinets and countertop ready for finishing",
      },
      {
        src: "/images/projects/lower-level-renovation-05.webp",
        width: 1400,
        height: 1050,
        alt: "Plank flooring installed across a drywalled room with a refrigerator against the wall",
        caption: "Plank flooring installed",
      },
      {
        src: "/images/projects/lower-level-renovation-06.webp",
        width: 1400,
        height: 1050,
        alt: "Plank flooring being installed over a concrete floor with a flooring cutter and tools",
        caption: "Flooring installation underway",
      },
    ],
  },
  {
    id: "paver-patio-seating-wall",
    title: "Paver Patio & Curved Seating Wall",
    categories: ["exterior"],
    services: ["concreteMasonry"],
    showcase: 4,
    description: "A paver patio with a curved retaining seating wall, pillars, and steps.",
    images: [
      {
        src: "/images/projects/paver-patio-seating-wall-01.webp",
        thumb: "/images/projects/paver-patio-seating-wall-01-sm.webp",
        width: 1200,
        height: 1600,
        thumbWidth: 555,
        thumbHeight: 740,
        alt: "Curved paver patio with a stone seating wall and pillars beside a lawn and pond",
        caption: "Paver patio with curved seating wall",
        position: "center 62%",
      },
      {
        src: "/images/projects/paver-patio-seating-wall-02.webp",
        width: 1200,
        height: 1600,
        alt: "Curved stone seating wall edging a patio of large gray paver stones",
        caption: "Curved wall and paver pattern",
      },
      {
        src: "/images/projects/paver-patio-seating-wall-03.webp",
        width: 1200,
        height: 1600,
        alt: "Large rectangular gray pavers laid in an interlocking pattern beside a seating wall",
        caption: "Paver pattern",
      },
      {
        src: "/images/projects/paver-patio-seating-wall-04.webp",
        width: 1200,
        height: 1600,
        alt: "Paver patio leading to stone steps at a building entrance",
        caption: "Steps at the building entrance",
      },
    ],
  },
  {
    id: "vinyl-siding-installation",
    title: "Vinyl Siding & House Wrap Installation",
    categories: ["exterior"],
    services: ["siding", "windows"],
    showcase: 5,
    description:
      "House wrap, new windows, and red vinyl siding installed on a brick and frame home.",
    images: [
      {
        src: "/images/projects/vinyl-siding-installation-01.webp",
        thumb: "/images/projects/vinyl-siding-installation-01-sm.webp",
        width: 1400,
        height: 1050,
        thumbWidth: 720,
        thumbHeight: 540,
        alt: "Home with house wrap above red vinyl siding and an installer on an orange ladder at a new window",
        caption: "House wrap and red vinyl siding going up",
      },
      {
        src: "/images/projects/vinyl-siding-installation-02.webp",
        width: 1400,
        height: 1050,
        alt: "Two-story brick home wrapped in house wrap with red vinyl siding on the lower level",
        caption: "Siding installation in progress",
      },
      {
        src: "/images/projects/vinyl-siding-installation-03.webp",
        width: 1200,
        height: 1600,
        alt: "Window opening in a brick wall covered with house wrap and a ladder beside it",
        caption: "Window opening before installation",
      },
      {
        src: "/images/projects/vinyl-siding-installation-04.webp",
        width: 1200,
        height: 1600,
        alt: "New window set in a brick wall wrapped in house wrap, with a ladder in front",
        caption: "New window installed",
      },
      {
        src: "/images/projects/vinyl-siding-installation-05.webp",
        width: 1200,
        height: 1600,
        alt: "Red vinyl siding on a two-story home with white trim and an installer on a ladder",
        caption: "Siding and trim nearing completion",
      },
      {
        src: "/images/projects/vinyl-siding-installation-06.webp",
        width: 1200,
        height: 1600,
        alt: "Red vinyl siding with white trim and a new entry door on a home with snow on the roof",
        caption: "Finished siding at the entry",
      },
    ],
    video: {
      src: "/videos/vinyl-siding-installation.mp4",
      poster: "/videos/vinyl-siding-installation-poster.webp",
      width: 406,
      height: 720,
      alt: "Installer fastening red vinyl siding near the roofline from a ladder",
      caption: "Siding installation video",
      duration: 17,
    },
  },
  {
    id: "bathroom-wall-paneling",
    title: "Bathroom Wall Paneling & Vanity",
    categories: ["kitchens-baths"],
    services: ["bathroom"],
    showcase: 2,
    description:
      "Horizontal white wall paneling, built-in shelving, and a new vanity in a bathroom update.",
    images: [
      {
        src: "/images/projects/bathroom-wall-paneling-01.webp",
        thumb: "/images/projects/bathroom-wall-paneling-01-sm.webp",
        width: 1400,
        height: 1050,
        thumbWidth: 720,
        thumbHeight: 540,
        alt: "Bathroom with horizontal white wall paneling, built-in shelves, a patterned shower curtain, and a white vanity",
        caption: "White wall paneling and built-in shelving",
      },
      {
        src: "/images/projects/bathroom-wall-paneling-02.webp",
        width: 1400,
        height: 1050,
        alt: "Bathroom wall covered in horizontal white planks beside a shower curtain and vanity",
        caption: "Wall paneling from another angle",
      },
    ],
  },
  {
    id: "plank-flooring-room",
    title: "Plank Flooring Installation",
    categories: ["flooring"],
    services: ["flooring"],
    showcase: 6,
    description:
      "Plank flooring installed over underlayment in a room, shown from underlayment to finished floor.",
    images: [
      {
        src: "/images/projects/plank-flooring-room-01.webp",
        thumb: "/images/projects/plank-flooring-room-01-sm.webp",
        width: 1200,
        height: 1600,
        thumbWidth: 555,
        thumbHeight: 740,
        alt: "Plank flooring being installed over orange underlayment with a measuring square and tools on the floor",
        caption: "Underlayment and first rows of planks",
        position: "center 55%",
      },
      {
        src: "/images/projects/plank-flooring-room-02.webp",
        width: 1200,
        height: 1600,
        alt: "Partially installed plank flooring with a cut-out board and a power drill on the floor",
        caption: "Planks being fitted around a doorway",
      },
      {
        src: "/images/projects/plank-flooring-room-03.webp",
        thumb: "/images/projects/plank-flooring-room-03-sm.webp",
        width: 1200,
        height: 1600,
        thumbWidth: 555,
        thumbHeight: 740,
        alt: "Finished gray plank floor with white baseboards in a room with yellow walls",
        caption: "Finished floor",
        position: "center 70%",
      },
    ],
    video: {
      src: "/videos/plank-flooring-room.mp4",
      poster: "/videos/plank-flooring-room-poster.webp",
      width: 406,
      height: 720,
      alt: "Finished plank flooring in a room with yellow walls and white baseboards",
      caption: "Flooring walkthrough video",
      duration: 11,
    },
  },
  {
    id: "framing-and-sheathing",
    title: "Framing & Sheathing Project",
    categories: ["construction"],
    services: ["additions"],
    showcase: 7,
    description:
      "New wall framing, OSB sheathing, floor framing, and roof framing during a renovation. Photographed while the work was in progress.",
    images: [
      {
        src: "/images/projects/framing-and-sheathing-01.webp",
        thumb: "/images/projects/framing-and-sheathing-01-sm.webp",
        width: 1200,
        height: 1600,
        thumbWidth: 555,
        thumbHeight: 740,
        alt: "New wall and stair framing above floor joists laid over a vapor barrier, work in progress",
        caption: "Wall, stair, and floor framing in progress",
      },
      {
        src: "/images/projects/framing-and-sheathing-02.webp",
        width: 1400,
        height: 1050,
        alt: "Interior framing with OSB sheathing, new windows, and exposed roof rafters during a renovation",
        caption: "Framing and sheathing with new windows",
      },
      {
        src: "/images/projects/framing-and-sheathing-03.webp",
        width: 1200,
        height: 1600,
        alt: "Framed window opening and floor framing with construction tools in the foreground",
        caption: "Window framing",
      },
      {
        src: "/images/projects/framing-and-sheathing-04.webp",
        width: 1400,
        height: 1050,
        alt: "OSB-sheathed wall framed with new studs",
        caption: "Sheathed wall framing",
      },
    ],
  },
  {
    id: "commercial-exterior-painting",
    title: "Commercial Building Exterior Painting & Walkway Coating",
    categories: ["commercial", "exterior"],
    services: ["propertyMaintenance", "painting"],
    showcase: 8,
    description:
      "Exterior painting of a commercial building, plus a coated covered walkway. Property maintenance work for a commercial property.",
    images: [
      {
        src: "/images/projects/commercial-exterior-painting-01.webp",
        thumb: "/images/projects/commercial-exterior-painting-01-sm.webp",
        width: 1400,
        height: 1050,
        thumbWidth: 720,
        thumbHeight: 540,
        alt: "Freshly painted yellow brick building with red doors and ornamental iron porch posts",
        caption: "Painted exterior with red doors",
      },
      {
        src: "/images/projects/commercial-exterior-painting-02.webp",
        width: 1400,
        height: 1050,
        alt: "Covered walkway along a freshly painted yellow building with green doors",
        caption: "Painted walkway-side exterior",
      },
      {
        src: "/images/projects/commercial-exterior-painting-03.webp",
        width: 1400,
        height: 1050,
        alt: "Yellow painted building front with red doors, white trim, and an ornamental iron post",
        caption: "Painted doors and trim",
      },
      {
        src: "/images/projects/commercial-exterior-painting-04.webp",
        width: 1400,
        height: 1050,
        alt: "Side of a yellow painted building with white stripe trim and a green roof",
        caption: "Painted building exterior",
      },
      {
        src: "/images/projects/commercial-exterior-painting-05.webp",
        width: 1400,
        height: 1050,
        alt: "Painted exterior wall and security doors with an ornamental iron post at a covered entry",
        caption: "Entry doors and iron post",
      },
      {
        src: "/images/projects/commercial-exterior-painting-06.webp",
        width: 1200,
        height: 1600,
        alt: "Red coated covered walkway along a painted brick building",
        caption: "Coated walkway",
      },
    ],
  },
  {
    id: "plank-accent-wall",
    title: "Multicolor Plank Accent Wall",
    categories: ["construction"],
    services: ["additions", "handyman"],
    showcase: 9,
    description: "A multicolor wood plank feature wall built over a concrete block wall.",
    images: [
      {
        src: "/images/projects/plank-accent-wall-01.webp",
        thumb: "/images/projects/plank-accent-wall-01-sm.webp",
        width: 1400,
        height: 1050,
        thumbWidth: 720,
        thumbHeight: 540,
        alt: "Finished accent wall made of wood planks in blue, black, tan, and natural tones",
        caption: "Finished plank accent wall",
      },
      {
        src: "/images/projects/plank-accent-wall-02.webp",
        width: 1400,
        height: 1050,
        alt: "Wood furring strips and colored planks being installed over a concrete block wall",
        caption: "Planks going up over the block wall",
      },
    ],
  },
  {
    id: "bedroom-flooring-wallpaper",
    title: "Bedroom Flooring & Accent Wallpaper",
    categories: ["flooring"],
    services: ["flooring", "handyman"],
    description: "New plank flooring and a floral accent wallpaper wall in a bedroom.",
    images: [
      {
        src: "/images/projects/bedroom-flooring-wallpaper-01.webp",
        thumb: "/images/projects/bedroom-flooring-wallpaper-01-sm.webp",
        width: 1400,
        height: 1050,
        thumbWidth: 720,
        thumbHeight: 540,
        alt: "Finished bedroom with a floral accent wallpaper wall, light blue walls, and a bed with blue bedding",
        caption: "Finished bedroom with accent wallpaper",
      },
      {
        src: "/images/projects/bedroom-flooring-wallpaper-02.webp",
        width: 1200,
        height: 1600,
        alt: "Bedroom with floral accent wallpaper, framed art, and a blue bed",
        caption: "Accent wallpaper wall",
      },
      {
        src: "/images/projects/bedroom-flooring-wallpaper-03.webp",
        width: 1200,
        height: 1600,
        alt: "Bedroom doorway view of new plank flooring with a dresser against the far wall, work in progress",
        caption: "New plank flooring in progress",
      },
    ],
    beforeAfter: {
      before: {
        src: "/images/projects/bedroom-flooring-wallpaper-03.webp",
        width: 1200,
        height: 1600,
        alt: "Bedroom doorway view of new plank flooring with a dresser against the far wall, work in progress",
      },
      after: {
        src: "/images/projects/bedroom-flooring-wallpaper-01.webp",
        width: 1400,
        height: 1050,
        alt: "Finished bedroom with a floral accent wallpaper wall, light blue walls, and a bed with blue bedding",
      },
      beforeLabel: "In progress",
      afterLabel: "Completed",
      note: "Same bedroom shown during flooring installation and after completion.",
    },
  },
  {
    id: "hardwood-floor-staining",
    title: "Hardwood Floor Sanding & Staining",
    categories: ["flooring"],
    services: ["flooring"],
    description:
      "Wood floors in hallways and rooms shown as bare wood and after staining and finishing.",
    images: [
      {
        src: "/images/projects/hardwood-floor-staining-01.webp",
        thumb: "/images/projects/hardwood-floor-staining-01-sm.webp",
        width: 720,
        height: 960,
        thumbWidth: 555,
        thumbHeight: 740,
        alt: "Glossy stained hardwood floor with visible wood grain",
        caption: "Stained and finished hardwood",
      },
      {
        src: "/images/projects/hardwood-floor-staining-02.webp",
        width: 720,
        height: 960,
        alt: "Glossy stained hardwood floor leading to white-trimmed doorways with painter's tape along the baseboards",
        caption: "Finished hardwood floor",
      },
      {
        src: "/images/projects/hardwood-floor-staining-03.webp",
        width: 720,
        height: 960,
        alt: "Stained hardwood hallway with painter's tape along the white baseboards",
        caption: "Hallway after staining",
      },
      {
        src: "/images/projects/hardwood-floor-staining-04.webp",
        width: 720,
        height: 960,
        alt: "Bare light wood hallway floor with a power cord running down the middle",
        caption: "Bare wood before finishing",
      },
      {
        src: "/images/projects/hardwood-floor-staining-05.webp",
        width: 1200,
        height: 1600,
        alt: "Room with light blue walls and a stained wood floor",
        caption: "Finished wood floor in a room",
      },
    ],
  },
  {
    id: "shower-tile-base",
    title: "Shower Floor Tile & Cement Board Backer",
    categories: ["kitchens-baths"],
    services: ["bathroom"],
    description:
      "Mosaic tile set on shower floors inside cement-board walls. Photographed during tile work.",
    images: [
      {
        src: "/images/projects/shower-tile-base-01.webp",
        thumb: "/images/projects/shower-tile-base-01-sm.webp",
        width: 1400,
        height: 1050,
        thumbWidth: 720,
        thumbHeight: 540,
        alt: "Mosaic-tiled shower floor with a drain beside a glass-block ledge and cement board walls",
        caption: "Mosaic tile shower floor (work in progress)",
      },
      {
        src: "/images/projects/shower-tile-base-02.webp",
        width: 1400,
        height: 1050,
        alt: "Shower pan with mosaic tile floor and cement board walls during construction",
        caption: "Shower pan and cement board walls",
      },
      {
        src: "/images/projects/shower-tile-base-03.webp",
        width: 1200,
        height: 1600,
        alt: "Tiled shower base surrounded by cement board walls, work in progress",
        caption: "Tiled shower base before wall finishing",
      },
    ],
  },
  {
    id: "commercial-interior-renovation",
    title: "Commercial Interior: Tile Replacement & Counter Framing",
    categories: ["commercial", "construction"],
    services: ["propertyMaintenance"],
    description:
      "Floor tile removal and replacement and new counter and wall framing inside a commercial space.",
    images: [
      {
        src: "/images/projects/commercial-interior-renovation-01.webp",
        thumb: "/images/projects/commercial-interior-renovation-01-sm.webp",
        width: 1400,
        height: 1050,
        thumbWidth: 720,
        thumbHeight: 540,
        alt: "New counter framing with cement board panels above a checkered tile floor inside a commercial space",
        caption: "Counter framing in progress",
      },
      {
        src: "/images/projects/commercial-interior-renovation-02.webp",
        width: 1200,
        height: 1600,
        alt: "New ceramic floor tiles laid with orange spacers on a cement board underlayment",
        caption: "New floor tile being set",
      },
      {
        src: "/images/projects/commercial-interior-renovation-03.webp",
        width: 1400,
        height: 1050,
        alt: "Floor tile area with spacers and plastic sheeting and blue tape protecting the surrounding area",
        caption: "Tile work with the area protected",
      },
      {
        src: "/images/projects/commercial-interior-renovation-04.webp",
        width: 1200,
        height: 1600,
        alt: "Framed counter wall with white paneling inside a commercial space",
        caption: "Counter wall framing",
      },
    ],
  },
  {
    id: "roof-shingle-replacement",
    title: "Roof Shingle Replacement",
    categories: ["exterior"],
    services: ["roofing"],
    description: "Old shingles removed and new roofing started on a pitched roof.",
    images: [
      {
        src: "/images/projects/roof-shingle-replacement-01.webp",
        thumb: "/images/projects/roof-shingle-replacement-01-sm.webp",
        width: 1200,
        height: 1600,
        thumbWidth: 555,
        thumbHeight: 740,
        alt: "Roof with old shingles torn off and new underlayment and shingles being installed",
        caption: "Shingle tear-off and replacement in progress",
        position: "center 70%",
      },
    ],
  },
  {
    id: "exterior-trim-painting",
    title: "Exterior Trim Painting on a Shingle-Sided Home",
    categories: ["exterior"],
    services: ["siding", "painting"],
    description: "White trim painted around windows on a cedar-shingle gable.",
    images: [
      {
        src: "/images/projects/exterior-trim-painting-01.webp",
        thumb: "/images/projects/exterior-trim-painting-01-sm.webp",
        width: 1400,
        height: 1050,
        thumbWidth: 720,
        thumbHeight: 540,
        alt: "Cedar shingle gable with white painted trim around two dormer windows",
        caption: "White trim around the gable windows",
      },
    ],
  },
];

export const HOME_SHOWCASE = PROJECTS.filter((p) => p.showcase).sort(
  (a, b) => (a.showcase ?? 0) - (b.showcase ?? 0),
);

export const projectsForService = (key: ServiceKey) =>
  PROJECTS.filter((p) => p.services.includes(key));
