import { ExternalLink } from "lucide-react";

import { COPY } from "@/lib/site-config";
import { SectionHeading } from "./section-heading";

// Google-style review cards driven by site.config.json → content.reviews.
// Only approved reviews render; with none approved the section is omitted.
// Review text is displayed exactly as supplied. No dates, photos, or structured
// data are generated.

const GOOGLE_STAR = "#FBBC04";
const AVATAR_COLORS = ["#1A73E8", "#188038", "#D93025", "#E37400", "#9334E6", "#007B83"];

function GoogleLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Google">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={className} role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="inline-block size-5"
          fill={i < Math.round(rating) ? GOOGLE_STAR : "#DADCE0"}
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}

export function GoogleReviews() {
  const { items, snapshot, googleReviewsUrl } = COPY.reviews;
  const approved = items.filter((r) => r.approved);
  if (approved.length === 0) return null;

  const showSnapshot = snapshot.display && snapshot.rating && snapshot.count;
  const link = /^https:\/\//i.test(googleReviewsUrl) ? googleReviewsUrl : "";

  return (
    <section id="reviews" className="section-pad scroll-mt-24 bg-white">
      <div data-reveal-group className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="What Customers Say About Blue Water Handyman LLC"
          description="See what customers have to say about their experience with Blue Water Handyman LLC."
        />

        {showSnapshot && (
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <GoogleLogo className="size-5" />
            <span className="font-semibold text-foreground">{snapshot.rating?.toFixed(1)}</span>
            <Stars rating={snapshot.rating ?? 5} className="whitespace-nowrap" />
            <span>Based on {snapshot.count} Google reviews (snapshot, not a live rating)</span>
          </p>
        )}

        <ul
          data-reveal-group
          className="mx-auto mt-12 flex flex-wrap justify-center gap-6 lg:gap-8"
        >
          {approved.map((review) => (
            <li
              key={`${review.author}-${review.text.slice(0, 24)}`}
              className="w-full max-w-xl md:w-[calc(50%-0.75rem)] lg:w-[calc(50%-1rem)]"
            >
              <figure className="flex h-full flex-col rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-[0_2px_14px_-6px_rgba(60,64,67,0.25)] sm:p-7">
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="flex size-11 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-white"
                    style={{
                      backgroundColor:
                        AVATAR_COLORS[review.author.charCodeAt(0) % AVATAR_COLORS.length],
                    }}
                  >
                    {review.author.charAt(0).toUpperCase()}
                  </span>
                  <figcaption className="min-w-0 flex-1">
                    <p className="truncate font-bold text-[#202124]">{review.author}</p>
                    <p className="text-xs text-[#5F6368]">Google review</p>
                  </figcaption>
                  <GoogleLogo className="size-6 shrink-0" />
                </div>
                <Stars rating={review.rating} className="mt-4 whitespace-nowrap" />
                <blockquote className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-[#202124]">
                  “{review.text}”
                </blockquote>
              </figure>
            </li>
          ))}
        </ul>

        {link && (
          <div className="mt-10 text-center">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-link hover:underline"
            >
              View All Google Reviews
              <ExternalLink className="size-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
