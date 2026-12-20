import {
  ArrowRight,
  Award,
  BadgeCheck,
  Clock,
  Phone,
  Receipt,
  ShieldCheck,
  Users,
} from "lucide-react";

import {
  BUSINESS_ALT_PHONE,
  BUSINESS_ALT_PHONE_TEL,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  COPY,
  CTA_PRIMARY,
  ON_CALL_BADGE,
  ON_CALL_PROMPT,
  ON_CALL_24H,
  FREE_ESTIMATES,
  APPROVED_REVIEWS,
  GOOGLE_RATING,
} from "@/lib/site-config";
import { GoogleLogo, Stars } from "./google-ui";
import { ctaButton } from "./buttons";
import { EstimateFormCard } from "./estimate-form";

const TRUST_POINTS = [
  { icon: BadgeCheck, label: "35 Years of Experience" },
  { icon: ShieldCheck, label: "Licensed & Insured" },
  { icon: Users, label: "Family-Owned & Operated" },
  { icon: Award, label: "Workmanship Guaranteed" },
  { icon: Receipt, label: "Free Estimates" },
  { icon: Clock, label: ON_CALL_BADGE },
];

// Homepage hero photo: AI-generated illustrative kitchen (labelled "Illustrative image" in the hero).
// Desktop uses a 16:9 crop; below lg a portrait crop is used so the kitchen stays recognizable.
const HERO_IMAGE = "/images/illustrative/hero-kitchen-illustrative.webp";
const HERO_IMAGE_MOBILE = "/images/illustrative/hero-kitchen-illustrative-mobile.webp";

// Two-column hero: business name + tagline + description + CTAs on the left,
// premium estimate form card on the right. Stacks vertically on mobile in
// the order: headline/description → CTAs → form.
export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[92vh] items-center overflow-hidden lg:min-h-svh"
    >
      <div className="absolute inset-0 -z-10 bg-primary">
        {/* Below lg the photo fills the first screen only; the rest of the stacked hero is solid navy. */}
        <div className="absolute inset-x-0 top-0 h-[min(100%,52rem)] lg:h-full">
          <picture>
            <source media="(max-width: 1023px)" srcSet={HERO_IMAGE_MOBILE} />
            <img
              src={HERO_IMAGE}
              alt="Illustrative image of a bright kitchen with white cabinets, a blue-gray island, and a stainless range hood"
              className="h-full w-full object-cover object-[50%_40%] lg:object-center"
              width={1448}
              height={814}
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          <div className="absolute inset-0 bg-linear-to-b from-primary/55 via-primary/25 to-primary/40" />
          <div className="absolute inset-0 bg-linear-to-r from-primary/85 via-primary/55 to-primary/5" />
          <div className="absolute inset-0 bg-primary/20 lg:hidden" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-primary lg:hidden" />
        </div>
        <span className="absolute bottom-3 right-4 rounded-full bg-primary/85 px-2.5 py-1 text-[0.7rem] font-semibold tracking-wide text-white/90 backdrop-blur-sm">
          Illustrative image
        </span>
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 py-28 sm:py-32 lg:pb-5 lg:pt-[5.25rem]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          {/* Left column ~55% */}
          <div className="max-w-2xl lg:max-w-none">
            <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2.5 lg:mb-4">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {COPY.hero.eyebrow}
              </p>
              {APPROVED_REVIEWS.length > 0 && (
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  <GoogleLogo className="size-4 shrink-0" />
                  {GOOGLE_RATING ? (
                    <>
                      <Stars
                        rating={GOOGLE_RATING.rating}
                        size="size-4"
                        empty="rgba(255,255,255,0.35)"
                      />
                      <span>
                        {GOOGLE_RATING.rating.toFixed(1)} on Google · {GOOGLE_RATING.count}{" "}
                        {GOOGLE_RATING.count === 1 ? "Review" : "Reviews"}
                      </span>
                    </>
                  ) : (
                    <>
                      <Stars rating={5} size="size-4" color="#FACC15" />
                      <span>Read Our Google Reviews</span>
                    </>
                  )}
                </a>
              )}
            </div>

            <h1 className="font-display text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white [word-break:break-word] sm:text-5xl lg:text-[clamp(2.4rem,5.6vh,3.35rem)]">
              {COPY.hero.headline}
            </h1>

            <p className="mt-4 font-display text-xl font-medium tracking-tight text-accent sm:text-2xl lg:mt-3 lg:text-[1.35rem]">
              {COPY.hero.tagline}
            </p>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85 sm:text-xl lg:mt-4 lg:max-w-xl lg:text-[1.05rem] lg:leading-relaxed">
              {COPY.hero.subheadline}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-6">
              <a href="#estimate" className={ctaButton({ variant: "gold", size: "lg" })}>
                {CTA_PRIMARY}
                <ArrowRight className="size-4" />
              </a>
              <a
                href={BUSINESS_PHONE_TEL}
                className={ctaButton({ variant: "outlineLight", size: "lg" })}
              >
                <Phone className="size-4" />
                Call Now
              </a>
            </div>

            <ul className="mt-8 grid max-w-lg grid-cols-1 gap-x-6 gap-y-2.5 text-sm font-semibold text-white sm:grid-cols-2 lg:mt-5 lg:max-w-xl lg:flex lg:flex-wrap lg:gap-x-5 lg:gap-y-2">
              {TRUST_POINTS.filter((t) =>
                t.label === "Free Estimates"
                  ? FREE_ESTIMATES
                  : t.label === ON_CALL_BADGE
                    ? ON_CALL_24H
                    : true,
              ).map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <Icon className="size-4.5 shrink-0 text-accent" />
                  {label}
                </li>
              ))}
            </ul>

            {ON_CALL_24H && (
              <p className="mt-6 text-sm font-semibold text-white/90 lg:mt-4">{ON_CALL_PROMPT}</p>
            )}
            <p className="mt-2 flex items-center gap-2.5 text-sm font-medium text-white/70">
              <Phone className="size-4 text-accent" />
              <span>Or call us at</span>
              <a
                href={BUSINESS_PHONE_TEL}
                className="font-semibold text-white underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {BUSINESS_PHONE}
              </a>
            </p>
            {BUSINESS_ALT_PHONE && (
              <p className="mt-2 flex items-center gap-2.5 pl-[1.65rem] text-sm font-medium text-white/70">
                <span>Alternate Phone</span>
                <a
                  href={BUSINESS_ALT_PHONE_TEL}
                  className="font-semibold text-white underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  {BUSINESS_ALT_PHONE}
                </a>
              </p>
            )}
          </div>

          {/* Right column ~40% — premium estimate form card */}
          <div className="lg:pl-4">
            <EstimateFormCard id="estimate" />
          </div>
        </div>
      </div>
    </section>
  );
}
