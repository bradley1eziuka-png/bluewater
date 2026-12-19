import { Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/config";
import {
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  BUSINESS_ALT_PHONE,
  BUSINESS_ALT_PHONE_TEL,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  COPY,
  LOGO,
  CTA_PRIMARY,
  ON_CALL_24H,
  ON_CALL_BADGE,
  ON_CALL_PROMPT,
  FREE_ESTIMATES,
} from "@/lib/site-config";
import { SERVICE_LIST } from "@/lib/services-data";
import { Logo } from "./logo";

const EXPLORE_LINKS = [
  { label: "Home", href: "/#top" },
  { label: "Gallery", href: "/our-work" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact", href: "/#contact" },
];

const SOCIAL_LABELS: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  google: "Google",
  yelp: "Yelp",
  nextdoor: "Nextdoor",
  youtube: "YouTube",
};

// Optional details — each line renders only if the client provided it.
function ContactDetails() {
  const { address, hours, serviceAreas, social } = siteConfig.business;
  // Service-area business: only the city/state is public. Street and ZIP are never rendered.
  const addressLine = [address.city, address.state].filter(Boolean).join(", ").trim();
  const socials = Object.entries(social).filter(([, url]) => url);
  if (!BUSINESS_EMAIL && !addressLine && !hours.length && !serviceAreas.length && !socials.length)
    return null;
  return (
    <div className="mt-6 space-y-3 text-sm text-white/70">
      {BUSINESS_EMAIL && (
        <a
          href={`mailto:${BUSINESS_EMAIL}`}
          className="flex items-center gap-2.5 transition-colors hover:text-accent"
        >
          <Mail className="size-4 text-accent" />
          {BUSINESS_EMAIL}
        </a>
      )}
      {addressLine && (
        <p className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
          {addressLine}
        </p>
      )}
      {serviceAreas.length > 0 && (
        <p>
          <span className="font-semibold text-white/85">Service areas:</span>{" "}
          {serviceAreas.join(", ")}
        </p>
      )}
      {hours.length > 0 && (
        <ul className="space-y-0.5">
          {hours.map((row) => (
            <li key={row.days}>
              <span className="font-semibold text-white/85">{row.days}:</span> {row.hours}
            </li>
          ))}
        </ul>
      )}
      {ON_CALL_24H && (
        <p>
          <span className="font-semibold text-white/85">24/7 on-call:</span> {ON_CALL_BADGE}.{" "}
          {ON_CALL_PROMPT}
        </p>
      )}
      {FREE_ESTIMATES && <p className="font-semibold text-white/85">Free estimates</p>}
      {socials.length > 0 && (
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          {socials.map(([key, url]) => (
            <a
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/85 transition-colors hover:text-accent"
            >
              {SOCIAL_LABELS[key] ?? key}
            </a>
          ))}
        </p>
      )}
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-20 sm:h-20" />
              {!LOGO.src && (
                <span className="font-display text-xl font-semibold tracking-tight">
                  {BUSINESS_NAME}
                </span>
              )}
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              {COPY.footerBlurb}
            </p>
            <a
              href={BUSINESS_PHONE_TEL}
              className="mt-6 inline-flex items-center gap-2.5 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent/60 hover:bg-white/10"
            >
              <Phone className="size-4 text-accent" />
              {BUSINESS_PHONE}
            </a>
            {BUSINESS_ALT_PHONE && (
              <a
                href={BUSINESS_ALT_PHONE_TEL}
                className="mt-3 flex items-center gap-2.5 text-sm font-medium text-white/80 transition-colors hover:text-accent"
              >
                <Phone className="size-4 text-accent" />
                Alternate Phone: {BUSINESS_ALT_PHONE}
              </a>
            )}
            <ContactDetails />
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LIST.map((service) => (
                <li key={service.slug}>
                  <a
                    href={service.path}
                    className="text-sm text-white/75 transition-colors hover:text-accent"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/#estimate"
                  className="text-sm text-white/75 transition-colors hover:text-accent"
                >
                  {CTA_PRIMARY}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-center text-xs text-white/55 sm:text-left">
            © {year} {BUSINESS_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-white/55">
            Handyman & Remodeling · St. Clair & Macomb Counties, MI
          </p>
          <a
            href="https://getarclo.com"
            target="_blank"
            rel="noopener"
            className="text-xs text-white/55 transition-colors hover:text-accent"
          >
            Website by Arclo
          </a>
        </div>
      </div>
    </footer>
  );
}
