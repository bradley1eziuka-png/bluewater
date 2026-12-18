# Blue Water Handyman LLC — website

Customized from the master painting-site template. Stack: TanStack Start + React + Tailwind v4 (npm).

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # production build (regenerates robots.txt / sitemap first)
npm run typecheck && npm run lint
npm run check      # pre-launch checklist (placeholders, leaked strings)
```

Everything business-specific lives in `src/config/site.config.json` (validated by `src/config/schema.ts`).
Service copy: `src/lib/services-data.ts`. Images: `public/images`.

## Before launch

- Set `seo.siteUrl` to the confirmed production domain → canonical URLs, sitemap, and indexing turn on
  (until then `robots.txt` blocks crawlers and pages carry `noindex`).
- The estimate form posts to Formspree (`form.provider` + `form.formspreeId` in `site.config.json`).
  It only reports success after Formspree confirms receipt.
- Confirm items listed in the hand-off report (email, address, Sunday hours, "laport", free estimates, reviews).
