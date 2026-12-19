import { ArrowRight } from "lucide-react";

import { BUSINESS_NAME, COPY, LOGO, CTA_PRIMARY } from "@/lib/site-config";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";

export function Trust() {
  return (
    <section className="section-pad bg-background">
      <div
        data-reveal-group
        className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16"
      >
        <div className="relative">
          {/* Logo panel: navy matches the logo artwork's own background so it blends seamlessly. */}
          <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl border border-border bg-[#000616] p-8 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] sm:p-10">
            <img
              src={LOGO.src}
              alt={LOGO.alt || `${BUSINESS_NAME} logo`}
              loading="lazy"
              className="max-h-full max-w-full object-contain"
              width={1000}
              height={542}
            />
          </div>
          <div className="absolute -bottom-5 -right-3 hidden rounded-2xl bg-primary px-6 py-5 shadow-xl sm:block">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              {COPY.about.badgeTitle}
            </p>
            <p className="mt-1 text-sm text-white/80">{COPY.about.badgeText}</p>
          </div>
        </div>

        <div>
          <SectionHeading align="left" eyebrow={COPY.about.eyebrow} title={COPY.about.title} />
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {COPY.about.body.split("\n\n").map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
          </div>
          <div className="mt-8">
            <a href="/#estimate" className={ctaButton({ variant: "solid", size: "md" })}>
              {CTA_PRIMARY}
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
