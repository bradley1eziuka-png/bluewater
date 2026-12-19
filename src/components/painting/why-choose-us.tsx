import { Award, BadgeCheck, Hammer, Users } from "lucide-react";

import { SectionHeading } from "./section-heading";

const REASONS = [
  {
    icon: BadgeCheck,
    title: "35 Years of Hands-On Experience",
    description:
      "Decades of practical experience in construction, remodeling, carpentry, flooring, and property maintenance, including homes, stores, and schools.",
  },
  {
    icon: Users,
    title: "Family-Owned & Operated",
    description:
      "A local, family-owned business that takes pride in its work and values dependable, friendly customer service. Licensed and insured.",
  },
  {
    icon: Award,
    title: "Workmanship Guaranteed",
    description:
      "We stand behind our work and are committed to customer satisfaction on every job.",
  },
  {
    icon: Hammer,
    title: "No Job Too Big or Too Small",
    description:
      "From everyday household repairs and honey-do lists to larger remodeling and construction projects, residential and commercial, including five motels Lenny currently maintains.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-pad scroll-mt-24 bg-secondary/40">
      <div data-reveal-group className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Your Local Handyman & Remodeling Contractor in the Blue Water Area"
          description="Working with one experienced contractor for repairs, remodeling, and maintenance keeps your property projects simple."
        />

        <div data-reveal-group className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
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
