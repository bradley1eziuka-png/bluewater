import { Camera, ImageIcon, Play, SplitSquareHorizontal } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import {
  GALLERY_CATEGORIES,
  PROJECTS,
  hasBeforeAfter,
  type GalleryCategory,
  type Project,
} from "@/lib/projects-data";
import { BeforeAfter } from "./before-after";
import { ProjectLightbox } from "./project-lightbox";

type Filter = "all" | GalleryCategory | "before-after" | "videos";

const INITIAL = 9;
const STEP = 6;

const matches = (p: Project, f: Filter) =>
  f === "all"
    ? true
    : f === "before-after"
      ? hasBeforeAfter(p)
      : f === "videos"
        ? Boolean(p.video)
        : p.categories.includes(f);

export function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [visible, setVisible] = useState(INITIAL);
  const [openId, setOpenId] = useState<string | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  // Only show filters that actually contain projects.
  const filters = useMemo(() => {
    const all: { id: Filter; label: string }[] = [{ id: "all", label: "All Projects" }];
    for (const c of GALLERY_CATEGORIES)
      if (PROJECTS.some((p) => p.categories.includes(c.id))) all.push({ id: c.id, label: c.label });
    if (PROJECTS.some(hasBeforeAfter)) all.push({ id: "before-after", label: "Before & After" });
    if (PROJECTS.some((p) => p.video)) all.push({ id: "videos", label: "Videos" });
    return all;
  }, []);

  const shown = PROJECTS.filter((p) => matches(p, filter));
  const pairs = PROJECTS.filter(hasBeforeAfter);
  const open = PROJECTS.find((p) => p.id === openId) ?? null;

  // Deep links from the homepage and service pages: /our-work#project-id opens that project.
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id && PROJECTS.some((p) => p.id === id)) setOpenId(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const close = useCallback(() => {
    setOpenId(null);
    if (window.location.hash) history.replaceState(null, "", window.location.pathname);
  }, []);

  return (
    <div data-reveal-group>
      <div
        role="group"
        aria-label="Filter projects"
        className="flex flex-wrap justify-center gap-2.5"
      >
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => {
              setFilter(f.id);
              setVisible(INITIAL);
            }}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              filter === f.id
                ? "border-primary bg-primary text-white"
                : "border-border bg-card text-primary hover:border-accent hover:text-link",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul data-reveal-group className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {shown.slice(0, visible).map((p, i) => {
          const cover = p.images[0]!;
          return (
            <li key={p.id} id={p.id} className="scroll-mt-28">
              <button
                type="button"
                onClick={(e) => {
                  lastFocus.current = e.currentTarget;
                  setOpenId(p.id);
                }}
                aria-label={`Open ${p.title}, ${p.images.length + (p.video ? 1 : 0)} items`}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-left shadow-[0_2px_20px_-12px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={cover.thumb ?? cover.src}
                    alt={cover.alt}
                    width={cover.thumbWidth ?? cover.width}
                    height={cover.thumbHeight ?? cover.height}
                    loading={i < 3 ? "eager" : "lazy"}
                    decoding="async"
                    style={{ objectPosition: cover.position }}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    {hasBeforeAfter(p) && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary/85 px-2.5 py-1 text-[0.7rem] font-semibold text-white backdrop-blur-sm">
                        <SplitSquareHorizontal className="size-3" /> Before &amp; After
                      </span>
                    )}
                    {p.video && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary/85 px-2.5 py-1 text-[0.7rem] font-semibold text-white backdrop-blur-sm">
                        <Play className="size-3" /> Video
                      </span>
                    )}
                  </div>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[0.7rem] font-semibold text-white">
                    <ImageIcon className="size-3" /> {p.images.length}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-link">
                    {GALLERY_CATEGORIES.find((c) => c.id === p.categories[0])?.label}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[0.92rem] leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      {visible < shown.length && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + STEP)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-link"
          >
            <Camera className="size-4" /> Load More Projects
          </button>
        </div>
      )}

      {shown.length === 0 && (
        <p className="mt-10 text-center text-muted-foreground">No projects in this category yet.</p>
      )}

      {(filter === "all" || filter === "before-after") && pairs.length > 0 && (
        <section data-reveal-group className="mt-20" aria-labelledby="before-after-heading">
          <h2
            id="before-after-heading"
            className="text-center font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
          >
            Before &amp; After
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            Side-by-side photos of the same space at different stages of the work.
          </p>
          <div data-reveal-group className="mx-auto mt-10 grid max-w-4xl gap-14">
            {pairs.map((p) => (
              <div key={p.id}>
                <h3 className="mb-4 text-center font-display text-lg font-semibold text-primary">
                  {p.title}
                </h3>
                <BeforeAfter data={p.beforeAfter!} title={p.title} />
              </div>
            ))}
          </div>
        </section>
      )}

      <ProjectLightbox project={open} onClose={close} returnFocusTo={lastFocus} />
    </div>
  );
}
