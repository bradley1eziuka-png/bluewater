import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { APPROVED_REVIEWS, GOOGLE_RATING, GOOGLE_REVIEWS_URL } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { GoogleLogo, Stars } from "./google-ui";
import { SectionHeading } from "./section-heading";

// Google-style review cards driven by site.config.json → content.reviews (see
// APPROVED_REVIEWS in site-config.ts). Review text is displayed exactly as supplied.
// No dates, photos, or structured data are generated, and no aggregate numbers are
// shown unless the owner has verified them (GOOGLE_RATING).
//
// Layout: 3 cards on desktop, 2 on tablet, 1 on mobile. When there are more cards than
// fit, the row scrolls (swipe / arrows / dots, scroll-snap); otherwise the cards are
// simply centered and no controls render.

const AVATAR_COLORS = ["#1A73E8", "#188038", "#D93025", "#E37400", "#9334E6", "#007B83"];

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.charAt(0) ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.charAt(0) ?? "") : "";
  return (first + last).toUpperCase();
}

function avatarColor(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

function ReviewCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [pages, setPages] = useState(1);
  const [active, setActive] = useState(0);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const overflow = el.scrollWidth - el.clientWidth;
    if (!first || overflow <= 2) {
      setPages(1);
      setActive(0);
      return;
    }
    const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    const total = Math.round(overflow / step) + 1;
    setPages(total);
    setActive(Math.min(total - 1, Math.round(el.scrollLeft / step)));
  }, []);

  useEffect(() => {
    measure();
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const go = (index: number) => {
    const el = trackRef.current;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !first) return;
    const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollTo({ left: index * step, behavior: "smooth" });
  };

  const multi = pages > 1;

  return (
    <div className="relative mt-10">
      <ul
        ref={trackRef}
        onScroll={measure}
        aria-label="Customer reviews"
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pb-3 pt-1 lg:gap-8 [&>li:first-child]:ml-auto [&>li:last-child]:mr-auto"
      >
        {APPROVED_REVIEWS.map((review) => (
          <li
            key={`${review.author}-${review.text.slice(0, 24)}`}
            className="flex w-full max-w-xl shrink-0 basis-full snap-start md:basis-[calc(50%-0.75rem)] lg:basis-[calc((100%-4rem)/3)]"
          >
            <figure className="flex w-full flex-col rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-[0_2px_14px_-6px_rgba(60,64,67,0.25)] sm:p-7">
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full text-base font-semibold text-white"
                  style={{ backgroundColor: avatarColor(review.author) }}
                >
                  {initials(review.author)}
                </span>
                <figcaption className="min-w-0 flex-1">
                  <p className="truncate font-bold text-[#202124]">{review.author}</p>
                  <p className="text-xs text-[#5F6368]">Google review</p>
                </figcaption>
                <GoogleLogo className="size-6 shrink-0 self-start" />
              </div>
              <Stars rating={review.rating} className="mt-4" />
              <blockquote className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-[#202124]">
                {review.text}
              </blockquote>
            </figure>
          </li>
        ))}
      </ul>

      {multi && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(Math.max(0, active - 1))}
            disabled={active === 0}
            aria-label="Previous reviews"
            className="flex size-10 items-center justify-center rounded-full border border-[#DADCE0] bg-white text-primary shadow-sm transition-colors hover:border-accent disabled:opacity-40"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex items-center gap-2" role="group" aria-label="Review pages">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show reviews ${i + 1}`}
                aria-current={i === active}
                className={cn(
                  "size-2.5 rounded-full transition-colors",
                  i === active ? "bg-primary" : "bg-[#DADCE0] hover:bg-muted-foreground/60",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(Math.min(pages - 1, active + 1))}
            disabled={active === pages - 1}
            aria-label="Next reviews"
            className="flex size-10 items-center justify-center rounded-full border border-[#DADCE0] bg-white text-primary shadow-sm transition-colors hover:border-accent disabled:opacity-40"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}

export function GoogleReviews() {
  if (APPROVED_REVIEWS.length === 0) return null;

  return (
    <section id="reviews" className="section-pad scroll-mt-24 bg-white">
      <div data-reveal-group className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="See What Our Customers Are Saying"
          description="See why homeowners and businesses throughout Port Huron and the Blue Water area choose Blue Water Handyman LLC for their repairs and remodeling projects."
        />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <GoogleLogo className="size-6" />
          {GOOGLE_RATING ? (
            <>
              <span className="text-lg font-bold text-[#202124]">
                {GOOGLE_RATING.rating.toFixed(1)}
              </span>
              <Stars rating={GOOGLE_RATING.rating} />
              <span>
                Based on {GOOGLE_RATING.count} Google review{GOOGLE_RATING.count === 1 ? "" : "s"}
              </span>
            </>
          ) : (
            <span className="font-semibold text-[#202124]">Google Reviews</span>
          )}
        </div>

        <ReviewCarousel />

        {GOOGLE_REVIEWS_URL && (
          <div className="mt-10 text-center">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-link hover:underline"
            >
              Read More Google Reviews
              <ExternalLink className="size-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
