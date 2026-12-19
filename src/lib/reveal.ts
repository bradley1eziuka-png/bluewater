// Scroll-reveal: content fades/slides in once as it enters the viewport.
//
// Progressive enhancement — everything is fully rendered in the server HTML.
// 1. REVEAL_BOOT_SCRIPT (inline in <head>) sets `data-reveal` on <html> before first
//    paint, unless the visitor prefers reduced motion or IntersectionObserver is missing.
//    Only then does the CSS in styles.css hide not-yet-revealed elements.
// 2. initReveal() (client only) observes the children of every `[data-reveal-group]`
//    container and reveals each one once, with a short stagger for siblings that
//    enter together. If it never runs (JS error, blocked bundle) the boot script's
//    timer removes `data-reveal` so nothing stays hidden.
// Only opacity/transform are animated, via CSS transitions.

export const REVEAL_BOOT_SCRIPT = `(function(){try{var d=document.documentElement;if(!('IntersectionObserver' in window))return;if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.setAttribute('data-reveal','');setTimeout(function(){if(!window.__revealOK)d.removeAttribute('data-reveal')},4000)}catch(e){}})();`;

const DURATION = 600;
const STEP = 85;
const MAX_DELAY = 340;
const CHILD_SELECTOR = "[data-reveal-group] > *";

export function initReveal(): () => void {
  const root = document.documentElement;
  if (!root.hasAttribute("data-reveal")) return () => {};

  const seenGroups = new WeakSet<Element>();
  const known = new WeakSet<Element>();
  const skip = new WeakSet<Element>();
  const timers = new Set<number>();

  const finish = (el: HTMLElement, delay: number) => {
    const t = window.setTimeout(
      () => {
        timers.delete(t);
        el.setAttribute("data-rv", "done");
        el.style.removeProperty("--rd");
      },
      DURATION + delay + 80,
    );
    timers.add(t);
  };

  // React tags every DOM node it has hydrated with a `__reactFiber$…` key. Touching an
  // attribute before that would be reported as a hydration mismatch, so entries for
  // not-yet-hydrated nodes wait (briefly) in `waiting`.
  const isHydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));
  const waiting = new Set<HTMLElement>();
  let pollTimer: number | undefined;
  const startedAt = performance.now();

  const reveal = (els: HTMLElement[]) => {
    const perGroup = new Map<Element, HTMLElement[]>();
    for (const el of els) {
      const parent = el.parentElement!;
      const list = perGroup.get(parent) ?? [];
      list.push(el);
      perGroup.set(parent, list);
    }
    for (const list of perGroup.values()) {
      list.sort((a, b) =>
        a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      );
      list.forEach((el, i) => {
        const delay = Math.min(i * STEP, MAX_DELAY);
        el.style.setProperty("--rd", `${delay}ms`);
        el.setAttribute("data-rv", "in");
        finish(el, delay);
      });
    }
  };

  const poll = () => {
    const give_up = performance.now() - startedAt > 4000;
    const ready: HTMLElement[] = [];
    waiting.forEach((el) => {
      if (give_up || isHydrated(el)) ready.push(el);
    });
    ready.forEach((el) => waiting.delete(el));
    const animate = ready.filter((el) => {
      if (!skip.has(el)) return true;
      el.setAttribute("data-rv", "done");
      return false;
    });
    if (animate.length) reveal(animate);
    if (!waiting.size) {
      window.clearInterval(pollTimer);
      pollTimer = undefined;
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      const now: HTMLElement[] = [];
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          io.unobserve(el);
          if (isHydrated(el)) now.push(el);
          else {
            waiting.add(el);
            pollTimer ??= window.setInterval(poll, 50);
          }
        } else if (entry.boundingClientRect.top < 0) {
          // Already scrolled past (e.g. reload mid-page): show without animating.
          io.unobserve(el);
          if (isHydrated(el)) el.setAttribute("data-rv", "done");
          else {
            waiting.add(el);
            pollTimer ??= window.setInterval(poll, 50);
            skip.add(el);
          }
        }
      }
      if (now.length) reveal(now);
    },
    { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
  );

  const scan = (scope: ParentNode) => {
    const groupsTouched = new Set<Element>();
    scope.querySelectorAll<HTMLElement>(CHILD_SELECTOR).forEach((el) => {
      if (known.has(el) || el.hasAttribute("data-rv") || el.hasAttribute("data-reveal-group"))
        return;
      const parent = el.parentElement!;
      if (seenGroups.has(parent)) {
        // Added later to a group already on screen (gallery filter, "show more"):
        // reveal once only, so show immediately.
        el.setAttribute("data-rv", "done");
        return;
      }
      groupsTouched.add(parent);
      // No DOM change yet: unrevealed elements are hidden by CSS alone (no data-rv),
      // so React hydration never sees attributes it didn't render.
      known.add(el);
      io.observe(el);
    });
    groupsTouched.forEach((g) => seenGroups.add(g));
  };

  scan(document);
  (window as unknown as { __revealOK?: boolean }).__revealOK = true;

  let queued = false;
  const mo = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      scan(document);
    });
  });
  mo.observe(document.body, { childList: true, subtree: true });

  return () => {
    mo.disconnect();
    io.disconnect();
    window.clearInterval(pollTimer);
    timers.forEach((t) => window.clearTimeout(t));
  };
}
