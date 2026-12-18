# SEO documentation

- [SEO-AUDIT.md](SEO-AUDIT.md): baseline crawl, implementation report, verification results, open items.
- [SEARCH-CONSOLE.md](SEARCH-CONSOLE.md): Google Search Console setup checklist and URLs to inspect.

Crawler used for the audit: `node scripts/seo-crawl.mjs <origin>` (no dependencies). It follows internal links
from `/`, then reports status, title, description, canonical, robots, headings, JSON-LD, links and images from
the initial HTML. Run it against a local dev server or the live site after every content or routing change.
