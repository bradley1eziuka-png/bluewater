import { ArrowRight } from "lucide-react";

import { SERVICE_LIST } from "@/lib/services-data";
import { SectionHeading } from "./section-heading";

// Homepage services grid — the first six enabled services get full cards; the
// rest are listed as links beneath. Each links to its dedicated service page.
const FEATURED = SERVICE_LIST.slice(0, 6);
const MORE = SERVICE_LIST.slice(6);

export function Services() {
  return (
    <section id="services" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="What We Do"
          title="Handyman, Home Remodeling & Property Improvement Services"
          description="From kitchen and bathroom remodeling, flooring, framing, decks, and fences to everyday household repairs, Blue Water Handyman LLC provides residential and commercial property improvement services throughout Port Huron and the surrounding Blue Water area. Work with one experienced, family-owned local contractor for a wide range of repair, renovation, and maintenance needs."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {FEATURED.map((service) => {
            const photo = service.photo;
            return (
              <article
                key={service.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_20px_-12px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.3)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {photo ? (
                    <img
                      src={photo.srcSmall ?? photo.src}
                      srcSet={
                        photo.srcSmall ? `${photo.srcSmall} 800w, ${photo.src} 1200w` : undefined
                      }
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw"
                      alt={photo.alt}
                      loading="lazy"
                      width={800}
                      height={600}
                      style={{ objectPosition: photo.position }}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="flex h-full w-full items-center justify-center bg-linear-to-br from-navy-soft via-primary to-primary"
                    >
                      <service.icon
                        className="size-16 text-accent transition-transform duration-500 ease-out group-hover:scale-110"
                        strokeWidth={1.5}
                      />
                    </div>
                  )}
                  {photo?.illustrative && (
                    <span className="absolute left-3 top-3 rounded-full bg-primary/85 px-3 py-1 text-[0.7rem] font-semibold tracking-wide text-white shadow-sm backdrop-blur-sm">
                      Illustrative image
                    </span>
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-primary/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-primary">
                    {service.cardTitle ?? service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {service.shortDescription}
                  </p>
                  <a
                    href={service.path}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-link transition-all hover:gap-2.5"
                  >
                    Learn More
                    <span className="sr-only"> about {service.cardTitle ?? service.title}</span>
                    <ArrowRight className="size-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {FEATURED.some((service) => service.photo?.illustrative) && (
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            Images labelled “Illustrative image” are AI-generated and represent the types of
            services we offer. They are not photos of Blue Water Handyman LLC projects. Real project
            photos appear in the service cards above and on our work page.
          </p>
        )}

        {MORE.length > 0 && (
          <div className="mt-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Also Available
            </p>
            <ul className="mt-5 flex flex-wrap justify-center gap-3">
              {MORE.map((service) => (
                <li key={service.slug}>
                  <a
                    href={service.path}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-link"
                  >
                    <service.icon className="size-4 text-link" />
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
