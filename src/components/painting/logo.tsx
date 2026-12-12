import { House } from "lucide-react";

import { cn } from "@/lib/utils";
import { BUSINESS_NAME, LOGO } from "@/lib/site-config";

// Business logo. The supplied logo has its own dark-navy background, so it is
// shown as a tightly cropped, unmodified badge that reads on light and dark headers.
// Business logo mark. With no logo set in site.config.json → branding.logo,
// a generic house mark is shown.
export function Logo({ className }: { className?: string }) {
  if (LOGO.src) {
    return (
      <img
        src={LOGO.src}
        alt={LOGO.alt || `${BUSINESS_NAME} logo`}
        width={1000}
        height={542}
        className={cn("h-12 w-auto shrink-0 rounded-lg object-contain sm:h-14", className)}
      />
    );
  }
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary shadow-sm",
        className,
      )}
    >
      <House className="size-5" />
    </span>
  );
}
