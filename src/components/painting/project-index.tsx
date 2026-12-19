import { GALLERY_CATEGORIES, PROJECTS } from "@/lib/projects-data";
import { SERVICES } from "@/lib/services-data";
import { SectionHeading } from "./section-heading";

// Text index of every portfolio project. It is part of the initial HTML, so project titles,
// descriptions and service links are readable without pressing "Load More". No images are loaded.
export function ProjectIndex() {
  return (
    <section data-reveal-group className="mt-24" aria-labelledby="project-index-heading">
      <SectionHeading
        eyebrow="Project Index"
        title="All Projects at a Glance"
        description="A quick overview of every project in our gallery. Select a project to open its photos."
      />
      <ul
        data-reveal-group
        id="project-index-heading"
        className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2"
      >
        {PROJECTS.map((p) => (
          <li
            key={p.id}
            className="rounded-xl border border-border bg-card p-5 shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-link">
              {GALLERY_CATEGORIES.find((c) => c.id === p.categories[0])?.label}
            </p>
            <h3 className="mt-1.5 font-display text-base font-semibold tracking-tight text-primary">
              <a href={`/our-work#${p.id}`} className="hover:text-link">
                {p.title}
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
            {p.services.length > 0 && (
              <p className="mt-3 text-sm text-muted-foreground">
                Related:{" "}
                {p.services.map((k, i) => (
                  <span key={k}>
                    {i > 0 && ", "}
                    <a href={SERVICES[k].path} className="font-semibold text-link hover:underline">
                      {SERVICES[k].title}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
