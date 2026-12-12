import { IMAGES } from "@/lib/site-images";
import { SectionHeading } from "./section-heading";

// Authentic client photos only. All three show work in progress, so they are
// labelled that way — nothing here is presented as a finished project.
const GALLERY = [
  {
    src: IMAGES.framing,
    alt: "Exposed roof rafters and new wall framing during an interior renovation in progress",
    label: "Framing in Progress",
    width: 1200,
    height: 1600,
  },
  {
    src: IMAGES.flooringRoom,
    alt: "Plank flooring being installed in a bedroom, with a circular saw and flooring boxes on the floor",
    label: "Flooring Installation in Progress",
    width: 720,
    height: 960,
  },
  {
    src: IMAGES.flooringCorner,
    alt: "Partially installed plank flooring in an empty room, with tools and flooring boxes",
    label: "Flooring Installation in Progress",
    width: 720,
    height: 960,
  },
];

export function Gallery() {
  return (
    <section id="our-work" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Work"
          title="Recent Handyman & Construction Projects"
          description="Explore actual work from Blue Water Handyman LLC, including framing, flooring installation, and property improvement projects."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {GALLERY.map((item, i) => (
            <figure
              key={`${item.label}-${i}`}
              className="group relative overflow-hidden rounded-2xl border border-border shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)]"
            >
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/80 via-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2 p-5 text-white opacity-0 transition-all duration-300 group-hover:opacity-100 max-lg:opacity-100">
                <span className="h-px w-6 bg-accent" />
                <span className="text-sm font-semibold tracking-wide">{item.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-10 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground/80">
          Work-in-progress photos from Blue Water Handyman LLC projects
        </p>
      </div>
    </section>
  );
}
