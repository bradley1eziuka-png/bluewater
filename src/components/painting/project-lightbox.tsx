import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import type { Project } from "@/lib/projects-data";
import { SERVICES } from "@/lib/services-data";

type Item =
  | { kind: "image"; src: string; width: number; height: number; alt: string; caption?: string }
  | {
      kind: "video";
      src: string;
      poster: string;
      width: number;
      height: number;
      alt: string;
      caption: string;
    };

function itemsFor(project: Project): Item[] {
  const items: Item[] = project.images.map((i) => ({
    kind: "image",
    src: i.src,
    width: i.width,
    height: i.height,
    alt: i.alt,
    ...(i.caption ? { caption: i.caption } : {}),
  }));
  if (project.video) {
    const v = project.video;
    items.push({
      kind: "video",
      src: v.src,
      poster: v.poster,
      width: v.width,
      height: v.height,
      alt: v.alt,
      caption: v.caption,
    });
  }
  return items;
}

// Accessible project viewer: Radix Dialog supplies the focus trap, Escape-to-close, and
// aria wiring. Only the current image is loaded (plus a one-image preload of the
// neighbours); videos are click-to-play with preload="none".
export function ProjectLightbox({
  project,
  onClose,
  returnFocusTo,
}: {
  project: Project | null;
  onClose: () => void;
  returnFocusTo?: React.RefObject<HTMLElement | null>;
}) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const items = project ? itemsFor(project) : [];
  const count = items.length;

  useEffect(() => setIndex(0), [project?.id]);

  const go = useCallback(
    (delta: number) => {
      if (count < 2) return;
      setIndex((i) => (i + delta + count) % count);
    },
    [count],
  );

  // Preload the next/previous still so navigation feels instant without loading the set.
  useEffect(() => {
    if (!project) return;
    for (const d of [1, -1]) {
      const n = items[(index + d + count) % count];
      if (n && n.kind === "image") new Image().src = n.src;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, project?.id]);

  const item = items[index];

  return (
    <DialogPrimitive.Root open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-black/95" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            if (returnFocusTo?.current) {
              e.preventDefault();
              returnFocusTo.current.focus();
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          className="fixed inset-0 z-[61] flex flex-col outline-none"
        >
          <div className="flex items-start justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <DialogPrimitive.Title className="truncate font-display text-base font-semibold text-white sm:text-lg">
                {project?.title}
              </DialogPrimitive.Title>
              <p className="text-xs text-white/60" aria-live="polite">
                {count > 0 && `${index + 1} of ${count}`}
              </p>
            </div>
            <DialogPrimitive.Close
              aria-label="Close project viewer"
              className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <X className="size-5" />
            </DialogPrimitive.Close>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16"
            onTouchStart={(e) => {
              touchX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const start = touchX.current;
              touchX.current = null;
              const end = e.changedTouches[0]?.clientX;
              if (start == null || end == null) return;
              if (Math.abs(end - start) > 50) go(end < start ? 1 : -1);
            }}
          >
            {count > 1 && (
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => go(-1)}
                className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent sm:left-4"
              >
                <ChevronLeft className="size-6" />
              </button>
            )}

            {item?.kind === "image" && (
              <img
                key={item.src}
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                decoding="async"
                className="max-h-full max-w-full rounded-lg object-contain"
              />
            )}
            {item?.kind === "video" && (
              <video
                key={item.src}
                controls
                muted
                playsInline
                preload="none"
                poster={item.poster}
                width={item.width}
                height={item.height}
                aria-label={item.alt}
                className="max-h-full max-w-full rounded-lg bg-black object-contain"
              >
                <source src={item.src} type="video/mp4" />
              </video>
            )}

            {count > 1 && (
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => go(1)}
                className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent sm:right-4"
              >
                <ChevronRight className="size-6" />
              </button>
            )}
          </div>

          <div className="px-4 py-4 text-center sm:px-6">
            {item?.caption && <p className="text-sm font-medium text-white/90">{item.caption}</p>}
            {project && index === 0 && (
              <p className="mx-auto mt-1 max-w-2xl text-xs leading-relaxed text-white/60">
                {project.description}
              </p>
            )}
            {project && index === 0 && project.services.length > 0 && (
              <p className="mx-auto mt-2 max-w-2xl text-xs text-white/60">
                Related services:{" "}
                {project.services.map((k, i) => (
                  <span key={k}>
                    {i > 0 && " · "}
                    <a href={SERVICES[k].path} className="font-semibold text-white/80 underline">
                      {SERVICES[k].title}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
