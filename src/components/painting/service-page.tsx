import { ArrowRight, Check, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  ON_CALL_24H,
  ON_CALL_DISCLAIMER,
  ON_CALL_PROMPT,
  BUSINESS_ALT_PHONE,
  BUSINESS_ALT_PHONE_TEL,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
} from "@/lib/site-config";
import { SERVICES, type ServiceConfig } from "@/lib/services-data";
import { RelatedProjects } from "./related-projects";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";

// Service-aware estimate link: opens the homepage form with this service preselected
// (the form reads the "#estimate:<slug>" hash; plain "#estimate" still works).
const estimateHref = (slug: string) => `/#estimate:${slug}`;

// Generates a complete service page from a single ServiceConfig so all
// service pages share one cohesive layout, voice, and visual system.
export function ServicePage({ service }: { service: ServiceConfig }) {
  return (
    <>
      {/* ── Service hero ─────────────────────────────────────────────── */}
      <section id="top" className="relative isolate flex min-h-[68vh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {service.heroImage ? (
            <img
              src={service.heroImage}
              alt={service.heroAlt}
              className="h-full w-full object-cover"
              width={2000}
              height={1125}
              loading="eager"
              fetchPriority="high"
            />
          ) : (
            <div
              aria-hidden
              className="h-full w-full bg-linear-to-br from-navy-soft via-primary to-primary"
            />
          )}
          <div className="absolute inset-0 bg-linear-to-b from-primary/88 via-primary/78 to-primary/68" />
          <div className="absolute inset-0 bg-linear-to-r from-primary/80 via-primary/50 to-primary/35" />
        </div>

        <div className="mx-auto w-full max-w-4xl px-6 py-32 text-center sm:py-36 lg:py-40">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {service.eyebrow}
          </p>
          <h1 className="font-display text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            {service.h1}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {service.shortDescription}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={estimateHref(service.slug)}
              className={ctaButton({ variant: "gold", size: "lg" })}
            >
              {service.ctaLabel}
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
          {service.onCall && ON_CALL_24H && (
            <p className="mt-6 text-sm font-semibold text-white/90">
              24-Hour Service Calls Available. {ON_CALL_PROMPT}
            </p>
          )}
          <p className="mt-4 flex items-center justify-center gap-2.5 text-sm font-medium text-white/70">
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
            <p className="mt-2 text-sm font-medium text-white/70">
              Alternate Phone{" "}
              <a
                href={BUSINESS_ALT_PHONE_TEL}
                className="font-semibold text-white underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {BUSINESS_ALT_PHONE}
              </a>
            </p>
          )}
        </div>
      </section>

      {/* ── Explanation ──────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div
          data-reveal-group
          className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <SectionHeading align="left" eyebrow="The Service" title={service.explanation.title} />
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {service.explanation.body}
            </p>
            <div className="mt-8">
              <a
                href={estimateHref(service.slug)}
                className={ctaButton({ variant: "solid", size: "md" })}
              >
                {service.ctaLabel}
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
          {service.photo ? (
            <div>
              <div className="relative overflow-hidden rounded-3xl border border-border shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
                <img
                  src={service.photo.src}
                  alt={service.photo.alt}
                  loading="lazy"
                  width={1200}
                  height={900}
                  style={{ objectPosition: service.photo.position }}
                  className="aspect-[4/3] w-full object-cover"
                />
                {service.photo.illustrative && (
                  <span className="absolute left-4 top-4 rounded-full bg-primary/85 px-3 py-1 text-xs font-semibold tracking-wide text-white shadow-sm backdrop-blur-sm">
                    Illustrative image
                  </span>
                )}
              </div>
              {service.photo.illustrative && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {service.photo.caption ??
                    "Illustrative image, AI-generated to represent this type of service. It is not a photo of a Blue Water Handyman LLC project. Actual project photos are featured in our work gallery."}
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-3xl bg-linear-to-br from-navy-soft via-primary to-primary p-8 text-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] sm:p-10">
              <service.icon className="size-12 text-accent" strokeWidth={1.5} />
              <p className="mt-6 font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Typical Work
              </p>
              <ul className="mt-4 space-y-3">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-white/90">
                    <Check className="mt-0.5 size-5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ── Planning: why people call, work provided, what shapes the estimate ─── */}
      <section className="section-pad bg-secondary/40">
        <div data-reveal-group className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Planning Your Project"
            title={`What to Know Before You Call About ${service.title}`}
            description="The most common reasons people reach out, the work we provide, and what shapes the scope and estimate."
          />
          <div data-reveal-group className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
            {[
              { title: "Common Reasons to Call", items: service.problems },
              { title: "Work We Provide", items: service.includes },
              { title: "What Shapes the Estimate", items: service.factors },
            ].map((col) => (
              <div
                key={col.title}
                className="rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
              >
                <h3 className="font-display text-lg font-semibold tracking-tight text-primary">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.92rem] leading-relaxed text-muted-foreground"
                    >
                      <Check className="mt-1 size-4 shrink-0 text-link" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {service.guide && (
            <div className="mx-auto mt-14 max-w-3xl">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-primary">
                {service.guide.title}
              </h3>
              {service.guide.paragraphs.map((para) => (
                <p key={para} className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Benefits ─────────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div data-reveal-group className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Why Blue Water"
            title={`${service.title} With Blue Water Handyman`}
            description="Family-owned, with 35 years of hands-on experience, serving homes and commercial properties across St. Clair and Macomb counties."
          />
          <div data-reveal-group className="mt-14 grid gap-6 sm:grid-cols-3 lg:gap-8">
            {service.benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_45px_-22px_rgba(0,0,0,0.25)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-accent shadow-sm">
                  <Check className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div data-reveal-group className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="How It Works"
            title="Getting Started With Your Project"
            description="Three steps from your first call to completed work."
          />
          <div className="relative mt-16">
            <div
              className="absolute left-0 right-0 top-7 hidden h-px bg-border lg:block"
              aria-hidden
            />
            <div data-reveal-group className="grid gap-10 sm:grid-cols-3 sm:gap-8">
              {service.process.map((step) => (
                <div
                  key={step.number}
                  className="relative flex flex-col items-center text-center sm:items-start sm:text-left"
                >
                  <span className="flex size-14 items-center justify-center rounded-full border-2 border-accent bg-background font-display text-xl font-semibold text-link shadow-sm">
                    {step.number}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {service.gallery.length > 0 && (
        <section className="section-pad bg-secondary/40">
          <div data-reveal-group className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Our Work"
              title="From the Job Site"
              description="Work-in-progress photos from Blue Water Handyman LLC projects."
            />
            <div data-reveal-group className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
              {service.gallery.map((item, i) => (
                <figure
                  key={`${item.label}-${i}`}
                  className="group relative overflow-hidden rounded-2xl border border-border shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)]"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    width={1200}
                    height={900}
                    style={{ objectPosition: item.position }}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2 bg-linear-to-t from-primary/80 to-transparent p-5 text-white">
                    <span className="h-px w-6 bg-accent" />
                    <span className="text-sm font-semibold tracking-wide">{item.label}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-10 text-center">
              <a
                href="/our-work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-link transition-all hover:gap-2.5"
              >
                See More Projects
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </section>
      )}

      {service.gallery.length === 0 && (
        <RelatedProjects
          serviceKey={service.key}
          title={service.cardTitle ?? service.title}
          skipSingleImageOf={service.key === "roofing" ? "roof-shingle-replacement" : undefined}
        />
      )}

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div data-reveal-group className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="Questions & Answers"
            title={`${service.title} Questions`}
            description="Straightforward answers to help you feel ready to start your project."
          />
          <Accordion data-reveal-group type="single" collapsible className="mt-12 space-y-4">
            {service.faqs.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`item-${i}`}
                className="rounded-xl border border-border bg-card px-6 shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
              >
                <AccordionTrigger className="py-5 text-left font-display text-base font-semibold tracking-tight text-primary hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent
                  forceMount
                  className="pb-5 text-[0.95rem] leading-relaxed text-muted-foreground"
                >
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── Related services ─────────────────────────────────────────── */}
      {service.related.length > 0 && (
        <section className="bg-secondary/40 pb-16 pt-4">
          <div data-reveal-group className="mx-auto max-w-4xl px-6">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Related Services
            </p>
            <ul data-reveal-group className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.related.map((key) => {
                const rel = SERVICES[key];
                return (
                  <li
                    key={key}
                    className="rounded-xl border border-border bg-card p-5 shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
                  >
                    <a
                      href={rel.path}
                      className="inline-flex items-center gap-2 font-display text-base font-semibold tracking-tight text-primary hover:text-link"
                    >
                      <rel.icon className="size-4 text-link" />
                      {rel.title} in Port Huron
                    </a>
                    {service.relatedNotes[key] && (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {service.relatedNotes[key]}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section
        id="estimate-cta"
        className="relative isolate scroll-mt-24 overflow-hidden bg-primary"
      >
        <div className="absolute inset-0 -z-10">
          {service.heroImage && (
            <img
              src={service.heroImage}
              alt=""
              aria-hidden
              loading="lazy"
              width={2000}
              height={1125}
              className="h-full w-full object-cover opacity-25"
            />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/90 to-primary/75" />
        </div>
        <div
          data-reveal-group
          className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24 lg:py-28"
        >
          <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Tell Us About Your Project
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            Tell us what you need done. Whether it's a quick repair or a full remodel, the first
            step is a conversation.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={estimateHref(service.slug)}
              className={ctaButton({ variant: "gold", size: "lg" })}
            >
              {service.ctaLabel}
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
          {service.onCall && ON_CALL_24H && (
            <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-white/75">
              <span className="font-semibold text-white">24/7 On-Call Availability.</span>{" "}
              {ON_CALL_PROMPT} {ON_CALL_DISCLAIMER}
            </p>
          )}
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-white/80">
            <a href="/our-work" className="underline-offset-4 hover:text-accent hover:underline">
              See project photos
            </a>
            <a href="/#reviews" className="underline-offset-4 hover:text-accent hover:underline">
              Read customer reviews
            </a>
            <a
              href="/service-areas"
              className="underline-offset-4 hover:text-accent hover:underline"
            >
              Areas we serve
            </a>
          </p>
          <p className="mt-5 text-sm font-medium text-white/60">
            Or call us directly at{" "}
            <a
              href={BUSINESS_PHONE_TEL}
              className="font-semibold text-white underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              {BUSINESS_PHONE}
            </a>
            {BUSINESS_ALT_PHONE && (
              <>
                {" "}
                · Alternate Phone{" "}
                <a
                  href={BUSINESS_ALT_PHONE_TEL}
                  className="font-semibold text-white underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  {BUSINESS_ALT_PHONE}
                </a>
              </>
            )}
          </p>
        </div>
      </section>
    </>
  );
}
