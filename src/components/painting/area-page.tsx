import { ArrowRight, MapPin, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { AREA_CITIES, AREA_GROUPS, areaPathFor, type AreaCity } from "@/lib/service-areas-data";
import {
  BUSINESS_ALT_PHONE,
  BUSINESS_ALT_PHONE_TEL,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  CTA_PRIMARY,
  ON_CALL_24H,
  ON_CALL_PROMPT,
} from "@/lib/site-config";
import { SERVICES, SERVICE_LIST } from "@/lib/services-data";
import { ctaButton } from "./buttons";
import { SectionHeading } from "./section-heading";

function AreaHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-primary">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-br from-navy-soft via-primary to-primary"
      />
      <div className="mx-auto w-full max-w-4xl px-6 pb-16 pt-32 text-center sm:pb-20 sm:pt-36">
        <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {eyebrow}
        </p>
        <h1 className="font-display text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{lead}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="/#estimate" className={ctaButton({ variant: "gold", size: "lg" })}>
            {CTA_PRIMARY}
            <ArrowRight className="size-4" />
          </a>
          <a
            href={BUSINESS_PHONE_TEL}
            className={ctaButton({ variant: "outlineLight", size: "lg" })}
          >
            <Phone className="size-4" />
            Call {BUSINESS_PHONE}
          </a>
        </div>
        {BUSINESS_ALT_PHONE && (
          <p className="mt-5 text-sm font-medium text-white/70">
            Alternate Phone{" "}
            <a
              href={BUSINESS_ALT_PHONE_TEL}
              className="font-semibold text-white underline-offset-4 hover:text-accent hover:underline"
            >
              {BUSINESS_ALT_PHONE}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}

function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <Accordion data-reveal-group type="single" collapsible className="mt-12 space-y-4">
      {faqs.map((faq, i) => (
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
  );
}

function ContactCta({ place }: { place?: string }) {
  return (
    <section className="section-pad bg-primary">
      <div data-reveal-group className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
          {place ? `Planning a Project in ${place}?` : "Planning a Project?"}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">
          Tell us what you need done and where the property is. We will follow up to talk through
          the project. Estimates are free. Business hours are Monday–Saturday, 8:00 AM–5:30 PM.
        </p>
        {ON_CALL_24H && (
          <p className="mx-auto mt-4 max-w-xl text-base font-semibold text-white/90">
            24/7 On-Call Availability. {ON_CALL_PROMPT}
          </p>
        )}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="/#estimate" className={ctaButton({ variant: "gold", size: "lg" })}>
            {CTA_PRIMARY}
            <ArrowRight className="size-4" />
          </a>
          <a
            href={BUSINESS_PHONE_TEL}
            className={ctaButton({ variant: "outlineLight", size: "lg" })}
          >
            <Phone className="size-4" />
            Call {BUSINESS_PHONE}
          </a>
        </div>
        {BUSINESS_ALT_PHONE && (
          <p className="mt-6 text-sm font-medium text-white/60">
            Alternate Phone{" "}
            <a
              href={BUSINESS_ALT_PHONE_TEL}
              className="font-semibold text-white underline-offset-4 hover:text-accent hover:underline"
            >
              {BUSINESS_ALT_PHONE}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}

export function CityPage({ city }: { city: AreaCity }) {
  return (
    <>
      <AreaHero eyebrow={`Serving ${city.name}, MI`} title={city.h1} lead={city.geography} />

      <section className="section-pad bg-background">
        <div data-reveal-group className="mx-auto max-w-3xl px-6">
          <p className="text-lg leading-relaxed text-muted-foreground">{city.intro}</p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            {city.businessNote}
          </p>
        </div>
      </section>

      <section className="section-pad bg-secondary/40">
        <div data-reveal-group className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="What We Do"
            title={`Projects We Take On in ${city.name}`}
            description="Each service has its own page with the details of the work and common questions."
          />
          <div data-reveal-group className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
            {city.highlights.map((h) => (
              <div
                key={h.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
              >
                <h3 className="font-display text-lg font-semibold tracking-tight text-primary">
                  {h.title}
                </h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-muted-foreground">
                  {h.body}
                </p>
                <ul className="mt-5 space-y-2">
                  {h.services.map((k) => (
                    <li key={k}>
                      <a
                        href={SERVICES[k].path}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-link hover:underline"
                      >
                        {SERVICES[k].title} in Port Huron &amp; St. Clair County
                        <ArrowRight className="size-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div data-reveal-group className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="How It Works"
            title={`Getting Started in ${city.name}`}
            description="A short conversation is the first step."
          />
          <ol className="mt-10 space-y-4">
            {city.getStarted.map((step, i) => (
              <li key={step} className="flex gap-4 text-base leading-relaxed text-muted-foreground">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-accent font-display font-semibold text-link">
                  {i + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-base leading-relaxed text-muted-foreground">
            You can also browse photos of{" "}
            <a href="/our-work" className="font-semibold text-link hover:underline">
              our completed and in-progress projects
            </a>
            . Project photos are not labelled by city.
          </p>
        </div>
      </section>

      <section className="section-pad bg-secondary/40">
        <div data-reveal-group className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="Questions & Answers"
            title={`${city.name} Customer Questions`}
            description="Straightforward answers about working with Blue Water Handyman LLC."
          />
          <FaqList faqs={city.faqs} />
        </div>
      </section>

      <ContactCta place={city.name} />

      <section className="bg-background py-12">
        <div data-reveal-group className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Also Serving
          </p>
          <ul data-reveal-group className="mt-5 flex flex-wrap justify-center gap-3">
            <li>
              <a
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-primary hover:border-accent hover:text-link"
              >
                <MapPin className="size-4 text-link" />
                Port Huron
              </a>
            </li>
            {city.nearby.map((slug) => {
              const c = AREA_CITIES.find((x) => x.slug === slug);
              return c ? (
                <li key={slug}>
                  <a
                    href={c.path}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-primary hover:border-accent hover:text-link"
                  >
                    <MapPin className="size-4 text-link" />
                    {c.name}
                  </a>
                </li>
              ) : null;
            })}
            <li>
              <a
                href="/service-areas"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-primary hover:border-accent hover:text-link"
              >
                All Service Areas
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

const HUB_FAQS = [
  {
    q: "Do you serve my community?",
    a: "We are based in Port Huron and serve St. Clair County, including Marysville, Fort Gratiot, Lexington, St. Clair, Marine City and Algonac, as well as Macomb County, including Chesterfield. If you are in a nearby community, call to confirm availability.",
  },
  {
    q: "Do you offer free estimates and 24-hour service calls?",
    a: "Estimates are free. We also offer 24-hour service calls by phone for urgent repairs and property issues, separate from our regular business hours of Monday–Saturday, 8:00 AM–5:30 PM. We can't guarantee a specific arrival time.",
  },
  {
    q: "Do you take projects in the Detroit area?",
    a: "Larger projects in the Detroit area may be considered. Contact us with a description of the project and its location to discuss availability.",
  },
  {
    q: "What should I include when I ask about a project outside Port Huron?",
    a: "The community where the property is, the type of work, the size of the area and any timing you have in mind. A short description is enough to start the conversation.",
  },
];

export function ServiceAreasHub() {
  return (
    <>
      <AreaHero
        eyebrow="Service Areas"
        title="Areas We Serve Around Port Huron, MI"
        lead="Blue Water Handyman LLC is based in Port Huron and serves homeowners, landlords and businesses across St. Clair County and Macomb County."
      />

      <section className="section-pad bg-background">
        <div data-reveal-group className="mx-auto max-w-4xl px-6">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Our primary service area is St. Clair County, with Macomb County as an additional
            market. Owner Leonard “Lenny” Davis has 35 years of hands-on experience, and the same
            business handles repairs, remodeling, construction and property maintenance, so one call
            can cover everything on your list.
          </p>
          <div data-reveal-group className="mt-12 grid gap-8 md:grid-cols-2">
            {AREA_GROUPS.map((g) => (
              <div
                key={g.county}
                className="rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
              >
                <h2 className="font-display text-xl font-semibold tracking-tight text-primary">
                  {g.county}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">{g.blurb}</p>
                <ul data-reveal-group className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {g.cities.map((name) => {
                    const path = areaPathFor(name);
                    return (
                      <li
                        key={name}
                        className="flex items-center gap-2 text-[0.95rem] font-semibold"
                      >
                        <MapPin className="size-4 shrink-0 text-link" />
                        {path ? (
                          <a href={path} className="text-link hover:underline">
                            {name}
                          </a>
                        ) : (
                          <span className="text-primary">{name}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 text-base leading-relaxed text-muted-foreground">
            Located in a nearby community? Call to confirm availability. Larger projects in the
            Detroit area may be considered.
          </p>
        </div>
      </section>

      <section className="section-pad bg-secondary/40">
        <div data-reveal-group className="mx-auto max-w-4xl px-6">
          <SectionHeading
            eyebrow="Services"
            title="Services Available Across Our Service Area"
            description="Every service below is available to homeowners, landlords and businesses in the communities above."
          />
          <ul data-reveal-group className="mt-10 grid gap-3 sm:grid-cols-2">
            {SERVICE_LIST.map((s) => (
              <li key={s.key}>
                <a
                  href={s.path}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-3.5 text-[0.95rem] font-semibold text-primary hover:border-accent hover:text-link"
                >
                  <s.icon className="size-4 shrink-0 text-link" />
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div data-reveal-group className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="Questions & Answers"
            title="Service Area Questions"
            description="How to find out whether we can help with your project."
          />
          <FaqList faqs={HUB_FAQS} />
        </div>
      </section>

      <ContactCta />
    </>
  );
}
