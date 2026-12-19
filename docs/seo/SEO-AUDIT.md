# Blue Water Handyman LLC: SEO audit and implementation report

Production origin: `https://www.bluewaterhandymanmi.com`
Status of this work: implemented locally and verified; **not committed, pushed or deployed**. No DNS or external account was changed.
Nothing here claims the site is indexed or ranking. It documents technical eligibility and on-page work only.

## 1. Critical indexing issues (found on the live site before any change)

Live crawl of 16 pages, `https://www.bluewaterhandymanmi.com`:

| Check                  | Before                                                                           | After (local production build)                                                          |
| ---------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `<meta name="robots">` | `noindex, nofollow` on all 16 pages                                              | none on the production host (indexable by default)                                      |
| `X-Robots-Tag` header  | none                                                                             | none on the production host; `noindex, nofollow` on every other host                    |
| Canonical              | none on any page                                                                 | one absolute, self-referencing `https://www.…` canonical per page                       |
| `robots.txt`           | `User-agent: *` / `Disallow: /`                                                  | `User-agent: *`, `Allow: /`, `Sitemap: https://www.bluewaterhandymanmi.com/sitemap.xml` |
| `/sitemap.xml`         | 404                                                                              | 200, `application/xml; charset=utf-8`, 20 URLs                                          |
| Apex / http variants   | `http→https` 308, `bluewaterhandymanmi.com → www` 308 (http apex takes two hops) | unchanged (handled by Vercel domain settings, not by this code)                         |

### Root cause

`seo.siteUrl` was empty, which (a) added `noindex, nofollow` to every page, (b) suppressed canonicals, and (c) made a build script write
a static `public/robots.txt` with `Disallow: /` and skip the sitemap.

### How production and preview are now separated

Both Vercel projects (`bluewater`, `bluewater-tmhy`) build this repository, and a `*.vercel.app` host serves the same code as the custom
domain, so indexing cannot be a build-time switch. It is decided **per request host** in `src/server.ts` using `src/lib/seo-files.ts`:

| Request host                                                                     | robots.txt                | sitemap.xml       | HTML responses                                                                               |
| -------------------------------------------------------------------------------- | ------------------------- | ----------------- | -------------------------------------------------------------------------------------------- |
| `www.bluewaterhandymanmi.com` (derived from `seo.siteUrl`)                       | `Allow: /` + Sitemap line | 200 XML (20 URLs) | indexable, no robots header                                                                  |
| anything else (localhost, `*.vercel.app`, branch/preview aliases, unknown hosts) | `Disallow: /`             | 404               | `X-Robots-Tag: noindex, nofollow` **and** `<meta name="robots" content="noindex, nofollow">` |

Canonical tags always point to the production URL, even when a preview host serves the page, so a preview can never become the preferred URL.
The static `public/robots.txt` and the `scripts/generate-seo-files.mjs` prebuild step were removed, because a static file would override the dynamic route.

Verified (a) against the built server entry with different `Host` headers, and (b) against the **Vercel Nitro function output**
(`DEPLOY_TARGET=vercel npm run build`, function invoked directly with `Host`/`X-Forwarded-Host`): production host → indexable, `bluewater-gilt.vercel.app` → noindex + `Disallow: /`.
Vercel's routing sends every non-static path (including `/robots.txt` and `/sitemap.xml`) to the function.
**Not verifiable until deployed:** that Vercel passes the original hostname in `X-Forwarded-Host`/`Host` in production. The code reads both. After deploy, run
`curl -sI https://www.bluewaterhandymanmi.com/ | grep -i x-robots` (must print nothing) and `curl -s https://www.bluewaterhandymanmi.com/robots.txt`.
If the production site ever appears noindex, this is the first thing to check.

### URL variants

- `/our-work/` (trailing slash) → 307 to `/our-work` (framework default; canonical already points to the clean URL).
- `/Our-Work` (case) and `?utm_…` variants return the page with the canonical of the clean URL (no duplicate indexable URLs).
- `/index.html`, unknown paths → 404.
- `http://bluewaterhandymanmi.com` takes two redirects to reach `https://www…` (Vercel domain setting; could be reduced to one hop in the Vercel dashboard, but is not harmful).

## 2. Approved indexable URLs (the sitemap, 20 URLs)

```
https://www.bluewaterhandymanmi.com/
https://www.bluewaterhandymanmi.com/our-work
https://www.bluewaterhandymanmi.com/services/kitchen-remodeling
https://www.bluewaterhandymanmi.com/services/bathroom-remodeling
https://www.bluewaterhandymanmi.com/services/flooring
https://www.bluewaterhandymanmi.com/services/additions-construction
https://www.bluewaterhandymanmi.com/services/decks-fences
https://www.bluewaterhandymanmi.com/services/painting
https://www.bluewaterhandymanmi.com/services/general-handyman-services
https://www.bluewaterhandymanmi.com/services/window-replacement
https://www.bluewaterhandymanmi.com/services/siding
https://www.bluewaterhandymanmi.com/services/drywall-trim
https://www.bluewaterhandymanmi.com/services/roofing
https://www.bluewaterhandymanmi.com/services/property-maintenance
https://www.bluewaterhandymanmi.com/services/concrete-masonry
https://www.bluewaterhandymanmi.com/services/eviction-cleanouts
https://www.bluewaterhandymanmi.com/service-areas
https://www.bluewaterhandymanmi.com/service-areas/marysville-mi
https://www.bluewaterhandymanmi.com/service-areas/fort-gratiot-mi
https://www.bluewaterhandymanmi.com/service-areas/st-clair-mi
```

The sitemap is generated from the same route inventory the app uses (`indexablePaths()` in `src/lib/seo-files.ts`), so adding a service or an approved
city page updates it automatically. It excludes preview hosts, redirects, error pages, fragments and any city page with `indexable: false`.

## 3. Baseline crawl (live site, before changes)

All 16 routes returned 200 with no redirects, one H1 each, unique titles/descriptions, a single `HomeAndConstructionBusiness` JSON-LD block (repeated on every page), no broken links or assets, and one decorative image without alt text per affected page. Route inventory confirmed by following internal links from `/`: homepage, 14 service pages (`/services/<slug>`), `/our-work`.

Baseline per page (live):

| Route                               | Status | Title                                                           | Robots meta       | Canonical | JSON-LD                     | H1  | Words (incl. nav/footer) |
| ----------------------------------- | ------ | --------------------------------------------------------------- | ----------------- | --------- | --------------------------- | --- | ------------------------ |
| /                                   | 200    | Handyman & Remodeling in Port Huron, MI \| Blue Water           | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 1979                     |
| /services/kitchen-remodeling        | 200    | Kitchen Remodeling in Port Huron, MI \| Blue Water              | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 762                      |
| /services/bathroom-remodeling       | 200    | Bathroom Remodeling in Port Huron, MI \| Blue Water             | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 708                      |
| /services/flooring                  | 200    | Hardwood & Laminate Flooring in Port Huron, MI \| Blue Water    | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 708                      |
| /services/additions-construction    | 200    | Framing & Construction in Port Huron, MI \| Blue Water          | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 690                      |
| /services/decks-fences              | 200    | Decks & Fences in Port Huron, MI \| Blue Water                  | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 686                      |
| /services/painting                  | 200    | Painting Services in Port Huron, MI \| Blue Water               | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 752                      |
| /services/general-handyman-services | 200    | Handyman Services in Port Huron, MI \| Blue Water               | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 755                      |
| /services/window-replacement        | 200    | Window Replacement in Port Huron, MI \| Blue Water              | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 670                      |
| /services/siding                    | 200    | Siding Installation & Repair in Port Huron, MI \| Blue Water    | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 690                      |
| /services/drywall-trim              | 200    | Drywall & Trim Contractor in Port Huron, MI \| Blue Water       | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 702                      |
| /services/roofing                   | 200    | Roof Repair & Replacement in Port Huron, MI \| Blue Water       | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 643                      |
| /services/property-maintenance      | 200    | Commercial Property Maintenance in Port Huron, MI \| Blue Water | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 661                      |
| /services/concrete-masonry          | 200    | Concrete & Masonry in Port Huron, MI \| Blue Water              | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 631                      |
| /services/eviction-cleanouts        | 200    | Eviction Cleanouts in Port Huron, MI \| Blue Water              | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 750                      |
| /our-work                           | 200    | Our Work & Remodeling Projects \| Blue Water Handyman LLC       | noindex, nofollow | none      | HomeAndConstructionBusiness | 1   | 538                      |

## 4. Implemented pages (after, local crawl)

| Route                               | Title (chars)                                                         | Meta description (chars)                                                                                                                                                                      | H1                                                              |
| ----------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| /                                   | Handyman & Remodeling in Port Huron, MI \| Blue Water Handyman (61)   | Experienced handyman and remodeling contractor in Port Huron, MI. Kitchen and bathroom renovations, painting, flooring and home repairs across the Blue Water area. (163)                     | Your Trusted Handyman & Remodeling Contractor in Port Huron, MI |
| /services/kitchen-remodeling        | Kitchen Remodeling in Port Huron, MI \| Blue Water Handyman (58)      | Kitchen remodeling and renovation in Port Huron, MI: layout changes, cabinet and backsplash updates, flooring and finish carpentry from one experienced contractor. (163)                     | Kitchen Remodeling in Port Huron, MI                            |
| /services/bathroom-remodeling       | Bathroom Remodeling in Port Huron, MI \| Blue Water Handyman (59)     | Bathroom remodeling and renovation in Port Huron, MI: tile installation, flooring, fixture updates and finish carpentry for worn or outdated bathrooms. (151)                                 | Bathroom Remodeling in Port Huron, MI                           |
| /services/flooring                  | Flooring Installation in Port Huron, MI \| Blue Water Handyman (61)   | Hardwood, laminate and ceramic tile flooring installation and replacement for homes and businesses in Port Huron, St. Clair and Macomb counties, MI. (148)                                    | Flooring Installation in Port Huron, MI                         |
| /services/additions-construction    | Home Additions & Framing in Port Huron, MI \| Blue Water (55)         | Framing, home additions, garages, pole barns and remodeling-related construction in Port Huron, St. Clair and Macomb counties, MI. 35 years of experience. (154)                              | Home Additions & Framing in Port Huron, MI                      |
| /services/decks-fences              | Deck & Fence Contractors in Port Huron, MI \| Blue Water (55)         | Deck building and repair and fence installation and repair for homes and properties in Port Huron and St. Clair County, MI. (123)                                                             | Deck & Fence Contractors in Port Huron, MI                      |
| /services/painting                  | Interior & Exterior Painters in Port Huron, MI \| Blue Water (59)     | Interior and exterior painting for homes and commercial properties in Port Huron, MI, including surface preparation, walls, ceilings and trim. (142)                                          | Interior & Exterior Painting in Port Huron, MI                  |
| /services/general-handyman-services | Home Repair & Handyman Services in Port Huron, MI \| Blue Water (62)  | Home repair and handyman services in Port Huron, MI: small household repairs, minor carpentry, trim, drywall patches and honey-do lists in a single visit. (154)                              | Home Repair & Handyman Services in Port Huron, MI               |
| /services/window-replacement        | Window Replacement in Port Huron, MI \| Blue Water Handyman (58)      | Window replacement in Port Huron, MI with the framing and trim around each opening handled as part of the job. Single windows or multiple openings. (147)                                     | Window Replacement in Port Huron, MI                            |
| /services/siding                    | Siding Installation & Repair in Port Huron, MI \| Blue Water (59)     | Siding installation, replacement and repair for homes and commercial buildings in Port Huron and St. Clair County, MI. (118)                                                                  | Siding Installation & Repair in Port Huron, MI                  |
| /services/drywall-trim              | Drywall Repair & Trim in Port Huron, MI \| Blue Water (52)            | Drywall repair and installation, baseboards, molding and finish carpentry for homes and businesses in Port Huron, MI. (117)                                                                   | Drywall Repair & Trim in Port Huron, MI                         |
| /services/roofing                   | Roof Repair & Replacement in Port Huron, MI \| Blue Water (56)        | Roof repair, roof leak repair and roof replacement for homes and commercial buildings in Port Huron and St. Clair County, MI. (125)                                                           | Roof Repair & Replacement in Port Huron, MI                     |
| /services/property-maintenance      | Commercial Property Maintenance in Port Huron, MI \| Blue Water (62)  | Commercial and rental property maintenance for landlords, property managers and business owners in Port Huron, MI: repairs, upkeep and winterization. (149)                                   | Commercial Property Maintenance in Port Huron, MI               |
| /services/concrete-masonry          | Concrete & Masonry in Port Huron, MI \| Blue Water (49)               | Concrete flatwork, brickwork and block work for residential and commercial properties in Port Huron and St. Clair County, MI. (125)                                                           | Concrete & Masonry in Port Huron, MI                            |
| /services/eviction-cleanouts        | Eviction & Rental Cleanouts in Port Huron, MI \| Blue Water (58)      | Eviction and rental property cleanouts for landlords and property managers in Port Huron, MI: furniture, belongings and debris removal to prepare a unit for turnover. (166)                  | Eviction & Rental Property Cleanouts in Port Huron, MI          |
| /our-work                           | Remodeling & Handyman Project Gallery \| Blue Water Handyman (59)     | Browse real kitchen, bathroom, flooring, siding, framing, painting and commercial maintenance projects by Blue Water Handyman LLC in Port Huron, MI. Many photos show work in progress. (183) | Remodeling & Handyman Project Gallery                           |
| /service-areas/marysville-mi        | Handyman & Remodeling in Marysville, MI \| Blue Water Handyman (61)   | Handyman repairs, remodeling and property maintenance for Marysville, MI homeowners, landlords and businesses from Port Huron-based Blue Water Handyman LLC. (156)                            | Handyman & Remodeling Services in Marysville, MI                |
| /service-areas/fort-gratiot-mi      | Remodeling & Handyman in Fort Gratiot, MI \| Blue Water Handyman (63) | Kitchen and bathroom remodeling, flooring, decks, fences and repairs in Fort Gratiot, MI, from Port Huron-based Blue Water Handyman LLC. Call or request an estimate. (165)                   | Remodeling & Handyman Services in Fort Gratiot, MI              |
| /service-areas/st-clair-mi          | Home Repair & Remodeling in St. Clair, MI \| Blue Water Handyman (63) | Siding, windows, roofing, flooring, remodeling and repairs in St. Clair, MI from Port Huron-based Blue Water Handyman LLC. Call or request an estimate. (151)                                 | Home Repair & Remodeling in St. Clair, MI                       |
| /service-areas                      | Service Areas: Port Huron & St. Clair County, MI \| Blue Water (61)   | Blue Water Handyman LLC serves Port Huron, Marysville, Fort Gratiot, St. Clair and communities across St. Clair and Macomb counties, MI. See where we work. (155)                             | Areas We Serve Around Port Huron, MI                            |

## 5. Search intent map (primary intent per page)

| Page                      | Primary search intent                                                             | Differentiation from other pages                |
| ------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------- |
| `/`                       | handyman Port Huron MI; remodeling contractor; handyman services St. Clair County | Broad entity page; owns the umbrella intent     |
| kitchen-remodeling        | kitchen remodeling / renovation Port Huron                                        | Layout, cabinets, backsplash, flooring          |
| bathroom-remodeling       | bathroom remodeling / renovation contractor                                       | Tile, fixtures, moisture-prone surfaces         |
| flooring                  | flooring installation Port Huron; hardwood, laminate, tile                        | Material comparison guide                       |
| additions-construction    | home additions; framing contractor; garages and pole barns                        | Scope definition, structural caveats            |
| decks-fences              | deck builders; fence installation and repair                                      | Repair vs rebuild                               |
| painting                  | painters Port Huron; interior, exterior, commercial painting                      | Preparation, commercial exterior evidence       |
| general-handyman-services | home repair services; small repairs; honey-do lists                               | Small jobs only; defers remodels to other pages |
| window-replacement        | window replacement; installation and trim                                         | Opening, framing, trim                          |
| siding                    | siding installation, repair and replacement                                       | Repair vs replace                               |
| drywall-trim              | drywall repair; installation; finish carpentry and trim                           | Patching, molding, baseboards                   |
| roofing                   | roof repair; roof leak repair; roof replacement                                   | Leak triage, repair vs replacement              |
| property-maintenance      | commercial property maintenance; rental maintenance; landlords                    | One-time vs ongoing, five-motel experience      |
| concrete-masonry          | concrete contractors; flatwork; brick and block                                   | Confirmed scope only                            |
| eviction-cleanouts        | eviction cleanouts; rental cleanouts; turnover                                    | Physical cleanout only, no legal proceedings    |
| `/our-work`               | remodeling and handyman projects; contractor portfolio                            | Authentic project gallery + text index          |
| `/service-areas`          | service area overview                                                             | County and community hub                        |
| city pages                | handyman / remodeling in Marysville, Fort Gratiot, St. Clair                      | See section 8                                   |

Titles are 49 to 63 characters; keywords are used once naturally in title, H1 and intro, not repeated in every section.

## 6. Significant copy and conversion changes

- **Homepage:** H1 kept as the shorter "Handyman & Remodeling Services in Port Huron, MI" (the longer variant wrapped to five lines on phones). New hero description. Services intro shortened; service-area paragraph de-duplicated; FAQ consolidated from 16 to 11 questions (separate kitchen, flooring, framing, deck, Macomb and small-job questions merged into broader ones); gallery blurb no longer repeats "35 years".
- **Service pages (all 14):** rewritten intros; new "Planning Your Project" section (common reasons to call, work provided, what shapes the estimate); service-specific guidance where useful (flooring materials, repair vs replace for roofing/siding/decks, scope definition for additions, one-time vs ongoing maintenance, what cleanouts do and don't include); FAQs consolidated per page (near-duplicate "small jobs" and rental/commercial-bathroom FAQs removed); service-specific CTA labels ("Request a Kitchen Estimate", "Discuss Your Bathroom Renovation", "Get an Estimate for Your Home Repairs", "Request Commercial Property Maintenance", "Discuss Your Rental Property Cleanout", …); related-service cards with a one-line reason; links to project photos, customer reviews and service areas next to the final CTA. Visible content grew from roughly 370 to 470 words to roughly 540 to 810 words of main content (crawler word counts include about 270 words of shared navigation and footer).
- **Estimate CTAs preselect the service:** service-page buttons link to `/#estimate:<service-slug>`; the form reads the hash, selects the service and scrolls to the form. Plain `#estimate` links still work; a hash is not a separate URL, so it creates no duplicate pages. All 14 services plus "Other / Not Sure" remain selectable.
- **Buttons:** CTA buttons use `min-height` instead of fixed height so longer labels wrap cleanly on small screens. Single-line buttons look identical.
- **Claims corrected:** the concrete page description no longer mentions foundations (not a confirmed service).

## 7. Internal linking

Added crawlable `<a href>` links (no JavaScript-only navigation):

- every service → 3 to 5 related services with a reason, e.g. Kitchen → Flooring, Drywall & Trim, Painting, Bathroom; Property Maintenance → Eviction Cleanouts, Painting, Flooring, Drywall & Trim, Handyman; Eviction Cleanouts → Property Maintenance, Painting, Flooring, Handyman; Additions → Concrete, Siding, Flooring, Drywall & Trim; Window Replacement → Siding, Drywall & Trim, Roofing;
- services → gallery projects (existing deep-linked "Recent … Projects" strips; roofing, decks and eviction have no distinct authentic project to show);
- gallery → services (each project in the new text index and in the lightbox links to its related service pages);
- every service page → `/our-work`, `/#reviews`, `/service-areas`;
- homepage service-area grid → the three city pages and the hub; footer "Service Areas" → hub; city pages ↔ each other, Port Huron (home) and the hub. The main navigation is unchanged.

## 8. Service-area architecture

`/service-areas` (hub) and `/service-areas/marysville-mi`, `/fort-gratiot-mi`, `/st-clair-mi`. No Port Huron city page (the homepage owns it) and no service-by-city matrix.
Data lives in `src/lib/service-areas-data.ts`. To add a city: add an entry (its name must already be in `business.serviceAreas`), copy a `service-areas.<slug>.tsx` route, then regenerate the route tree (`npm run build`).
Each city entry has an `indexable` flag. `false` serves `noindex, follow` and omits the page from the sitemap.

**Indexing status:** hub and all three city pages are `indexable: true`. **Honest assessment:** the city pages are the least differentiated pages on the site. They contain about 330 words of unique content each: widely documented geography only, a different service emphasis and different FAQs per city, but no city-specific completed work, customers or local facts (none were provided, and none were invented). Treat them as candidates for enrichment (one verified project or fact per city) and, if you prefer the cautious route, set `indexable: false` for them until then.
Marine City, Algonac, Lexington and Chesterfield have no pages yet (deferred).

## 9. Gallery

All 15 projects, filters, Load More (9 then 15), lightbox, deep links, muted click-to-play video (`preload="none"`), and the disabled Before & After feature are unchanged. Added:

- new title, description and H1 ("Remodeling & Handyman Project Gallery"), new intro, breadcrumb markup;
- a text-only "All Projects at a Glance" index: all 15 project titles and descriptions are now in the initial HTML (verified 15 of 15), each linking to its lightbox deep link and related service pages, with no additional image or video requests (initial HTML references 11 images and no video files);
- related-service links inside the lightbox.
  No individual project pages were created. No AI imagery was added.

## 10. Structured data

- `HomeAndConstructionBusiness` kept and extended: stable `@id` (`https://www.bluewaterhandymanmi.com/#business`), canonical `url`, `logo`, `image`, `description`, `founder` (Leonard Davis), primary `telephone`, alternate `contactPoint`, `email`, `openingHoursSpecification` (Mon to Sat 08:00 to 17:30), `areaServed` (8 cities, 2 counties). Port Huron, MI appears only as locality and region: no street address, geo coordinates, ratings, review counts or social profiles (none exist).
- `Service` markup on each of the 14 service pages, with `provider` pointing at the business `@id`.
- `BreadcrumbList` on service pages, gallery, hub and city pages.
- No FAQ, Review or AggregateRating markup.
- All blocks parse as valid JSON on all 20 pages (checked by the crawler). **Not run:** Google's Rich Results Test / Schema Markup Validator (external tools); run them once after deploy.

## 11. Reviews and trust signals

One Google review (Tayler Castro) is displayed and preserved. A second review is stored but `approved: false` and stays hidden pending owner approval. `content.reviews.googleReviewsUrl` is empty, so no "read more reviews / leave a review" link was created; add the real Google Business Profile URL when it exists. Trust points used: 35 years of experience, authentic project photos, residential and commercial work, homes/stores/schools background, five motels, direct phone access.

## 12. Performance (lab measurements vs field data)

Lab only: headless Chrome, unthrottled, from this machine, against the **currently live** site (before these changes, which are mostly text and a text index, no new images or scripts):

| Page                           | Viewport | FCP/LCP (ms) | CLS   | Transfer (KB) | JS (KB) | Images (KB) | Video requests |
| ------------------------------ | -------- | ------------ | ----- | ------------- | ------- | ----------- | -------------- |
| `/`                            | 375      | 768          | 0     | 668           | 191     | 457         | 0              |
| `/`                            | 1440     | 744          | 0.011 | 1064          | 191     | 854         | 0              |
| `/services/kitchen-remodeling` | 375      | 556          | 0     | 329           | 185     | 125         | 0              |
| `/services/kitchen-remodeling` | 1440     | 560          | 0.063 | 368           | 185     | 164         | 0              |
| `/our-work`                    | 375      | 560          | 0     | 556           | 189     | 347         | 0              |
| `/our-work`                    | 1440     | 768          | 0.001 | 626           | 189     | 417         | 0              |

These are lab figures, not Core Web Vitals field data: the site is new and Google has no real-user (CrUX) data for it yet. Interaction responsiveness (INP) cannot be measured in a lab run without scripted interaction and was not measured. Observations: hero image has `fetchpriority="high"`/eager loading with a separate mobile crop; gallery images below the first three are lazy; videos use `preload="none"`; one Google Fonts stylesheet (`display=swap`). The kitchen page's desktop CLS of 0.063 is within the "good" range (under 0.1) but is the highest value seen; worth re-checking with real-user data. Re-measure after deployment.

## 13. Verification results

| Check                                                        | Result                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tsc --noEmit`                                               | pass                                                                                                                                                                                                                                                                                                                                                 |
| `eslint`                                                     | 0 errors, 7 warnings (the same 7 pre-existing react-refresh warnings)                                                                                                                                                                                                                                                                                |
| `npm run build` (standard)                                   | pass                                                                                                                                                                                                                                                                                                                                                 |
| `DEPLOY_TARGET=vercel npm run build` (Nitro Vercel preset)   | pass; `/robots.txt` and `/sitemap.xml` are not static files and route to the function                                                                                                                                                                                                                                                                |
| Crawl, local dev server                                      | 20 pages, 0 broken internal links or assets, no duplicate titles or descriptions, canonical and JSON-LD on every page                                                                                                                                                                                                                                |
| Per-page checks, 20 routes × 375/768/1024/1440 px (80 runs)  | 80 of 80: exactly one H1, no horizontal overflow, no broken images, no console errors                                                                                                                                                                                                                                                                |
| Host behavior, built server entry and Vercel function output | production host: indexable; other hosts: noindex header + meta, robots `Disallow: /`, sitemap 404                                                                                                                                                                                                                                                    |
| Estimate form (fetch mocked, **no live submission**)         | required-field validation, loading/disabled state, one request for repeated clicks, error message with both numbers and entered data preserved, success message and reset; every request targets `formspree.io/f/xbgyazey`; 14 services + "Other" in the dropdown; hash preselect works (`/#estimate:eviction-cleanouts` selects Eviction Cleanouts) |
| Gallery                                                      | 7 filters, 9 then 15 cards, 2 videos, 4 flooring projects, lightbox focus and Escape, muted non-autoplaying video, deep link opens the right project, no Before & After                                                                                                                                                                              |

Not run: an end-to-end test of the deployed production host (requires deployment), Google Rich Results Test, a field Core Web Vitals report, a real Formspree submission (none was authorized).

## 14. Unverified business information and inconsistencies (not resolved by guessing)

- **Years in business:** the website says seven years (about page, FAQ); the original onboarding notes said "approximately six years". Needs owner confirmation.
- **Licensed and insured, family-owned, workmanship guaranteed:** carried over as statements by the owner. No license number, insurer, certificate or warranty terms are on file, none are published, and none were expanded in this work. The logo image and og-image say "Licensed & Insured".
- **Email:** `wblue0969@gmail.com` is used everywhere; earlier notes flagged a possible discrepancy with another address. Confirm which is correct.
- **(810) 525-3128:** published as the "Alternate Phone". Confirm it is a regular line.
- **Hero image:** the homepage hero (kitchen) is an AI-generated illustration, labelled "Illustrative image". The kitchen service-card image is also labelled illustrative. Decks & Fences and Drywall & Trim use illustrative images; authentic photos would strengthen them.
- **Eviction Cleanouts:** icon panel only, no photo.
- **Second Google review** and Google review URL: not approved or not available.
- **Two Before & After pairs:** still disabled pending owner confirmation.
- **Service-area pages:** city copy relies on public geography; owner should confirm each community is served at the level implied (the FAQ answers say it is part of the service area).
- **Concrete & Masonry:** the earlier card text mentioned "foundations"; removed because only flatwork, brick and block work are confirmed.
- **Business hours** Monday to Saturday 8:00 AM to 5:30 PM, Port Huron location: published as configured.

## 15. Remaining SEO recommendations

1. Deploy, then verify production headers/robots/sitemap (commands in section 1) and submit the sitemap in Search Console ([SEARCH-CONSOLE.md](SEARCH-CONSOLE.md)).
2. Claim and complete the Google Business Profile (service-area business, hours, services, photos) and add its URL to `site.config.json` for `sameAs` and the reviews link.
3. Collect and approve more genuine reviews; consider a review request link on the site.
4. Add one verified, permissioned project and one local fact per city page, or set those pages to `indexable: false` until then.
5. Replace the illustrative Decks & Fences, Drywall & Trim and kitchen-card images and add a real Eviction Cleanouts photo.
6. Build citations (NAP-consistent) in local directories using the same business name and phone numbers.
7. Reduce http-apex redirect chain to one hop in Vercel domains (optional).
8. Decide whether `bluewater-tmhy` should keep deploying this repository; both projects build every push.
9. Re-run `node scripts/seo-crawl.mjs https://www.bluewaterhandymanmi.com` after deployment and again after content edits.

## 16. Owner-confirmed updates: free estimates, 24-hour service calls, address privacy

- **Config:** `business.freeEstimates` and `business.onCall24h` in `site.config.json` (constants `CTA_PRIMARY`, `CTA_FORM`, `ON_CALL_*` in `src/lib/site-config.ts`). Regular hours stay in `business.hours` and are always shown separately from on-call availability.
- **Free means estimates and quotes only.** Copy never says inspections, service calls, repairs or projects are free.
- **24-hour service calls** are described as by phone, with no guaranteed arrival time and no promise for remodeling or larger projects (those are scheduled in regular hours). No emergency plumbing or electrical capability is claimed. Service pages with the on-call note: General Handyman, Roofing, Window Replacement, Siding, Drywall & Trim, Property Maintenance.
- **Structured data:** opening hours remain Monday to Saturday 8:00 to 17:30. 24-hour availability is deliberately **not** encoded as opening hours, because that would misstate the regular hours.
- **Address privacy:** no street address existed in the config, pages, maps, metadata or structured data. As a safeguard, the footer and JSON-LD now ignore `address.street` and `address.zip`, so one can never be published by accident. Only "Port Huron, MI" is shown.
