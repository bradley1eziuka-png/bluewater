import { BUSINESS_CALL_TEXT } from "@/lib/site-config";
import { SectionHeading } from "./section-heading";

const STEPS = [
  {
    number: "01",
    title: "Get a Free Estimate",
    description: `${BUSINESS_CALL_TEXT}, or send the estimate form with what you need done and where the property is.`,
  },
  {
    number: "02",
    title: "Discuss Your Project",
    description:
      "We follow up to go over the scope of the work, your questions, and what to expect before anything starts.",
  },
  {
    number: "03",
    title: "Get the Work Done",
    description:
      "Once the plan is clear, the work gets done with dependable workmanship from start to finish.",
  },
];

export function Process() {
  return (
    <section className="section-pad bg-secondary/40">
      <div data-reveal-group className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="How It Works"
          title="Getting Started With Your Handyman or Remodeling Project"
          description="Three steps from your first call to completed work."
        />

        <div className="relative mt-16">
          <div
            className="absolute left-0 right-0 top-7 hidden h-px bg-border lg:block"
            aria-hidden
          />
          <div data-reveal-group className="grid gap-10 sm:grid-cols-3 sm:gap-8">
            {STEPS.map((step) => (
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
  );
}
