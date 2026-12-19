import { ArrowRight } from "lucide-react";

import { projectsForService, type Project } from "@/lib/projects-data";
import type { ServiceKey } from "@/config";
import { SectionHeading } from "./section-heading";

// Small "recent work" strip for a service page, driven by projects-data.ts.
// `skipProjectId` avoids repeating the project the page's main photo came from.
export function RelatedProjects({
  serviceKey,
  title,
  skipSingleImageOf,
}: {
  serviceKey: ServiceKey;
  title: string;
  skipSingleImageOf?: string | undefined;
}) {
  const projects: Project[] = projectsForService(serviceKey)
    .filter((p) => !(p.id === skipSingleImageOf && p.images.length < 2))
    .slice(0, 3);
  if (projects.length === 0) return null;

  return (
    <section className="section-pad bg-secondary/40">
      <div data-reveal-group className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Work"
          title={`Recent ${title} Projects`}
          description="Real photos from Blue Water Handyman LLC projects. Open any project to see more."
        />
        <ul data-reveal-group className="mt-12 flex flex-wrap justify-center gap-6">
          {projects.map((p) => {
            const cover = p.images[0]!;
            return (
              <li key={p.id} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                <a
                  href={`/our-work#${p.id}`}
                  className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-22px_rgba(0,0,0,0.25)]"
                >
                  <img
                    src={cover.thumb ?? cover.src}
                    alt={cover.alt}
                    width={cover.thumbWidth ?? cover.width}
                    height={cover.thumbHeight ?? cover.height}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: cover.position }}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="block p-5 font-display text-base font-semibold tracking-tight text-primary">
                    {p.title}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 text-center">
          <a
            href="/our-work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-link transition-all hover:gap-2.5"
          >
            View All Projects
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
