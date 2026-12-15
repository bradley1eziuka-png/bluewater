import type { BeforeAfter as BeforeAfterData } from "@/lib/projects-data";

// Labeled side-by-side comparison. The two photos are taken from different angles, so a
// slider would misrepresent the work; this shows both honestly. Stacks on mobile.
export function BeforeAfter({ data, title }: { data: BeforeAfterData; title: string }) {
  const sides = [
    { label: data.beforeLabel, img: data.before },
    { label: data.afterLabel, img: data.after },
  ];
  return (
    <figure>
      <div className="grid gap-4 sm:grid-cols-2">
        {sides.map(({ label, img }) => (
          <div
            key={label}
            className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)]"
          >
            <img
              src={img.src}
              alt={img.alt || `${title}: ${label}`}
              width={img.width}
              height={img.height}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="absolute left-3 top-3 rounded-full bg-primary/85 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-sm backdrop-blur-sm">
              {label}
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-center text-sm leading-relaxed text-muted-foreground">
        {data.note}
      </figcaption>
    </figure>
  );
}
