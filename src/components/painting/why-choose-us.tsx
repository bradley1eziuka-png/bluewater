import { Building2, BadgeCheck, Hammer, Smile } from "lucide-react";

import { SectionHeading } from "./section-heading";

const REASONS = [
  {
    icon: BadgeCheck,
    title: "35 Years of Experience",
    description:
      "Decades of hands-on work in construction, remodeling, carpentry, and property maintenance, across houses, stores, and schools.",
  },
  {
    icon: Hammer,
    title: "Small Repairs to Big Renovations",
    description:
      "Hire one experienced contractor for a leaky roof, a honey-do list, a bathroom remodel, or an addition.",
  },
  {
    icon: Building2,
    title: "Residential & Commercial",
    description:
      "Homes, businesses, and property managers. Leonard currently maintains five motels alongside residential work.",
  },
  {
    icon: Smile,
    title: "Prompt, Friendly Service",
    description:
      "Respectful, on-time service and dependable workmanship are the foundation of how Blue Water Handyman LLC works.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-pad scroll-mt-24 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="One Experienced Contractor for the Whole To-Do List"
          description="Blue Water Handyman LLC is owner-operated, licensed and insured, and serves St. Clair County, Michigan."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_45px_-22px_rgba(0,0,0,0.25)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-accent shadow-sm transition-colors group-hover:bg-accent group-hover:text-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                  {reason.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
