# Google Search Console checklist

Nothing here has been done yet: Search Console is **not** connected, no verification token exists, and the site
has **not** been submitted. These are steps for the site owner.

**Canonical production URL:** `https://www.bluewaterhandymanmi.com/`
**Sitemap URL:** `https://www.bluewaterhandymanmi.com/sitemap.xml`

## 1. Add and verify the property

1. Sign in to Search Console with the Google account that will own the property.
2. Choose **Domain** property type and enter `bluewaterhandymanmi.com`. This covers the apex, `www` and any
   subdomains in one property. Verify with the DNS TXT record Google gives you (added where the domain's DNS is
   managed: this work did not change DNS).
3. If a Domain property is not practical, add a **URL-prefix** property for
   `https://www.bluewaterhandymanmi.com/` and verify with the HTML-file or meta-tag method. A meta-tag token would need
   a one-line addition to `src/routes/__root.tsx` (`{ name: "google-site-verification", content: "<token>" }`).

## 2. Submit the sitemap

In **Sitemaps**, submit `sitemap.xml`. Google should report "Success" and 20 discovered URLs.

## 3. Inspect and request indexing (in this order)

1. `https://www.bluewaterhandymanmi.com/`
2. `https://www.bluewaterhandymanmi.com/services/kitchen-remodeling`
3. `https://www.bluewaterhandymanmi.com/services/bathroom-remodeling`
4. `https://www.bluewaterhandymanmi.com/services/painting`
5. `https://www.bluewaterhandymanmi.com/services/property-maintenance`
6. `https://www.bluewaterhandymanmi.com/our-work`
7. `https://www.bluewaterhandymanmi.com/service-areas`

The rest are discovered through internal links and the sitemap.

## 4. Approved indexable URLs (the sitemap)

See the sitemap section of [SEO-AUDIT.md](SEO-AUDIT.md).

## 5. After a few weeks

- Check **Pages** for "Excluded" reasons; every page should be "Indexed" or "Discovered / Crawled, currently not indexed" (normal for a new site).
- Check **Experience > Core Web Vitals** once enough real-user data exists (new sites often show none at first).
- Connect and verify the Google Business Profile, and add its public profile and review URLs to `business.social.google` and `content.reviews.googleReviewsUrl` in `site.config.json` when they exist.

Do not read "technical SEO checks pass" as "indexed" or "ranking": indexing and rankings are decided by Google over time.
