import { ArrowRight } from "lucide-react";

import { HOME_SHOWCASE } from "@/lib/projects-data";
import { ctaButton } from "./buttons";
import { SectionHeading } from "./section-heading";

// Homepage showcase: the strongest authentic project covers, each linking to the full
// project on /our-work. Driven by `showcase` order in projects-data.ts.
export function Gallery() {
  return (
    <section id="our-work" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Work"
          title="Quality Craftsmanship Across St. Clair County"
          description="Explore real remodeling, repair, and construction projects from Blue Water Handyman LLC. From everyday home improvements to larger renovations, our work reflects 35 years of hands-on industry experience. Many photos show work in progress."
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {HOME_SHOWCASE.map((p) => {
            const cover = p.images[0]!;
            return (
              <li key={p.id}>
                <a
                  href={`/our-work#${p.id}`}
                  aria-label={`View project: ${p.title}`}
                  className="group relative block overflow-hidden rounded-2xl border border-border shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)]"
                >
                  <img
                    src={cover.thumb ?? cover.src}
                    alt={cover.alt}
                    width={cover.thumbWidth ?? cover.width}
                    height={cover.thumbHeight ?? cover.height}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: cover.position }}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/80 via-primary/5 to-transparent" />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2 p-5 text-white">
                    <span className="h-px w-6 shrink-0 bg-accent" />
                    <span className="text-sm font-semibold tracking-wide">{p.title}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 text-center">
          <a href="/our-work" className={ctaButton({ variant: "solid", size: "lg" })}>
            View Our Work
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
