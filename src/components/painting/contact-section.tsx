import { ArrowRight, Phone } from "lucide-react";

import {
  BUSINESS_ALT_PHONE,
  BUSINESS_ALT_PHONE_TEL,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
} from "@/lib/site-config";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";

// The homepage "Contact" section — a confident call-to-call block that points
// to the estimate form in the hero. The form itself lives in the hero so the
// page never shows two identical forms.
export function ContactSection() {
  return (
    <section id="contact" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Talk About Your Project"
          description="Tell us what you need done and where the property is. We'll follow up to talk through the project."
        />

        <div className="mx-auto mt-10 max-w-lg rounded-2xl border border-border bg-secondary/50 p-8 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Prefer to talk it through?
          </p>
          <a
            href={BUSINESS_PHONE_TEL}
            className="mt-3 flex items-center justify-center gap-3 font-display text-3xl font-semibold tracking-tight text-primary transition-colors hover:text-link"
          >
            <Phone className="size-7 text-link" />
            {BUSINESS_PHONE}
          </a>
          {BUSINESS_ALT_PHONE && (
            <p className="mt-3 text-sm text-muted-foreground">
              Alternate Phone:{" "}
              <a
                href={BUSINESS_ALT_PHONE_TEL}
                className="font-semibold text-primary transition-colors hover:text-link"
              >
                {BUSINESS_ALT_PHONE}
              </a>
            </p>
          )}
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Call Monday–Saturday, 8:00 AM–5:30 PM and we'll talk through your project and answer
            your questions.
          </p>
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="/#estimate" className={ctaButton({ variant: "gold", size: "lg" })}>
            Request an Estimate
            <ArrowRight className="size-4" />
          </a>
          <a href={BUSINESS_PHONE_TEL} className={ctaButton({ variant: "solid", size: "lg" })}>
            <Phone className="size-4" />
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
