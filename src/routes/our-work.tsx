import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";

import { ctaButton } from "@/components/painting/buttons";
import { ProjectGallery } from "@/components/painting/project-gallery";
import { SiteLayout } from "@/components/painting/site-layout";
import { SectionHeading } from "@/components/painting/section-heading";
import { PROJECTS } from "@/lib/projects-data";
import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { SERVICE_LIST } from "@/lib/services-data";
import { pageHead } from "@/lib/seo";

const TITLE = "Our Work & Remodeling Projects | Blue Water Handyman LLC";
const DESCRIPTION =
  "Explore real kitchen, bathroom, flooring, siding, framing, and commercial maintenance projects from Blue Water Handyman LLC in Port Huron and St. Clair County, MI.";

export const Route = createFileRoute("/our-work")({
  head: () => pageHead({ title: TITLE, description: DESCRIPTION, path: "/our-work" }),
  component: OurWorkPage,
});

function OurWorkPage() {
  // Link only to services that actually have projects in the portfolio.
  const linked = SERVICE_LIST.filter((s) => PROJECTS.some((p) => p.services.includes(s.key)));
  return (
    <SiteLayout>
      <section id="top" className="relative isolate overflow-hidden bg-primary">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-br from-navy-soft via-primary to-primary"
        />
        <div className="mx-auto w-full max-w-4xl px-6 pb-16 pt-32 text-center sm:pb-20 sm:pt-36">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Our Work
          </p>
          <h1 className="font-display text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Our Remodeling &amp; Handyman Projects
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Explore real projects from Blue Water Handyman LLC, including kitchen and bathroom
            updates, flooring installations, siding and exterior work, framing and carpentry, and
            commercial property maintenance throughout St. Clair County and surrounding communities.
            Many photos show work in progress.
          </p>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <ProjectGallery />

          {linked.length > 0 && (
            <div className="mt-20 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Learn More About Our Services
              </p>
              <ul className="mt-5 flex flex-wrap justify-center gap-3">
                {linked.map((s) => (
                  <li key={s.slug}>
                    <a
                      href={s.path}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-link"
                    >
                      <s.icon className="size-4 text-link" />
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <SectionHeading
            eyebrow="Get Started"
            title="Ready to Start Your Next Project?"
            description="Whether you're planning a remodel, tackling home repairs, or improving your commercial property, Blue Water Handyman LLC is ready to discuss your project."
          />
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/#estimate" className={ctaButton({ variant: "gold", size: "lg" })}>
              Request an Estimate
              <ArrowRight className="size-4" />
            </a>
            <a href={BUSINESS_PHONE_TEL} className={ctaButton({ variant: "solid", size: "lg" })}>
              <Phone className="size-4" />
              Call {BUSINESS_PHONE}
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
