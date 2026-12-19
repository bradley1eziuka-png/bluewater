import { ArrowRight, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/config";
import { areaPathFor } from "@/lib/service-areas-data";
import { BUSINESS_PHONE, BUSINESS_PHONE_TEL, CTA_PRIMARY } from "@/lib/site-config";
import { ctaButton } from "./buttons";
import { SectionHeading } from "./section-heading";

// Compact homepage service-area overview, driven by business.serviceAreas.
// Communities with a dedicated page (see service-areas-data.ts) are linked; others are listed.
export function ServiceArea() {
  const areas = siteConfig.business.serviceAreas.map((a) => a.replace(/,\s*MI$/, ""));
  if (areas.length === 0) return null;

  return (
    <section id="service-area" className="section-pad scroll-mt-24 bg-background">
      <div data-reveal-group className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Service Area"
          title="Handyman & Remodeling Services Throughout the Blue Water Area"
          description="Based in Port Huron, Michigan, Blue Water Handyman LLC serves homeowners, landlords, and businesses throughout St. Clair County and Macomb County, from household repairs in Marysville to remodeling in Fort Gratiot and commercial property maintenance across the region."
        />

        <ul data-reveal-group className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {areas.map((area) => {
            const path = area === "Port Huron" ? undefined : areaPathFor(area);
            return (
              <li
                key={area}
                className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3.5 text-[0.95rem] font-semibold text-primary shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
              >
                <MapPin className="size-4 shrink-0 text-link" />
                {path ? (
                  <a href={path} className="hover:text-link hover:underline">
                    {area}
                  </a>
                ) : (
                  area
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 text-center">
          <p className="mx-auto max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
            Located in a nearby community? Contact us to confirm availability. Larger projects in
            the Detroit area may be considered.{" "}
            <a href="/service-areas" className="font-semibold text-link hover:underline">
              See all service areas
            </a>
            .
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/#estimate" className={ctaButton({ variant: "gold", size: "md" })}>
              {CTA_PRIMARY}
              <ArrowRight className="size-4" />
            </a>
            <a href={BUSINESS_PHONE_TEL} className={ctaButton({ variant: "solid", size: "md" })}>
              <Phone className="size-4" />
              Call {BUSINESS_PHONE}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
