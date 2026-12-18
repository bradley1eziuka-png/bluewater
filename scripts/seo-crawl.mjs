// Lightweight SEO crawler (no dependencies). Usage:
//   node scripts/seo-crawl.mjs <origin> [--host <Host header>] [--json out.json]
// Discovers routes by following internal links from "/", then reports per-page SEO facts
// from the initial server-rendered HTML (title, description, canonical, robots, headings, JSON-LD,
// links, images, alt text, FAQ text, word count) and checks internal links and images.
import { writeFileSync } from "node:fs";
const args = process.argv.slice(2);
const origin = args[0].replace(/\/+$/, "");
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : undefined);
const hostHeader = opt("--host");
const outFile = opt("--json");
const get = (u, o = {}) =>
  fetch(u, {
    redirect: o.redirect ?? "follow",
    method: o.method,
    headers: hostHeader ? { host: hostHeader } : {},
  });
const strip = (s) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
const attr = (tag, n) => (tag.match(new RegExp(`\\s${n}="([^"]*)"`, "i")) || [])[1];

async function page(path) {
  const res = await get(origin + path);
  const html = await res.text();
  const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
  const metaBy = (k, v) => metas.filter((m) => attr(m, k) === v).map((m) => attr(m, "content"));
  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
  const body = (html.match(/<body[\s\S]*<\/body>/i) || [html])[0].replace(
    /<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi,
    " ",
  );
  const anchors = [...html.matchAll(/<a\b[^>]*>/gi)].map((m) => attr(m[0], "href")).filter(Boolean);
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => ({
    src: attr(m[0], "src"),
    alt: attr(m[0], "alt"),
  }));
  const ld = [
    ...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
  ].map((m) => {
    try {
      return JSON.parse(m[1].replace(/&quot;/g, '"'));
    } catch {
      return { error: "invalid JSON" };
    }
  });
  const hs = (t) =>
    [...html.matchAll(new RegExp(`<${t}\\b[^>]*>([\\s\\S]*?)</${t}>`, "gi"))].map((m) =>
      strip(m[1]),
    );
  return {
    path,
    status: res.status,
    finalUrl: res.url,
    xRobots: res.headers.get("x-robots-tag"),
    title: strip((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, ""])[1]),
    description: metaBy("name", "description"),
    robots: metaBy("name", "robots"),
    canonical: links.filter((l) => attr(l, "rel") === "canonical").map((l) => attr(l, "href")),
    ogTitle: metaBy("property", "og:title"),
    ogImage: metaBy("property", "og:image"),
    ogUrl: metaBy("property", "og:url"),
    h1: hs("h1"),
    h2: hs("h2"),
    words: strip(body).split(" ").length,
    ldTypes: ld.map((d) => d["@type"] ?? (d["@graph"] || []).map((g) => g["@type"])),
    ld,
    anchors,
    imgs,
    noAlt: imgs.filter((i) => i.alt === undefined || i.alt === "").length,
  };
}

const seen = new Map();
const queue = ["/"];
while (queue.length) {
  const p = queue.shift();
  if (seen.has(p)) continue;
  const r = await page(p);
  seen.set(p, r);
  for (const a of r.anchors) {
    let u;
    try {
      u = new URL(a, origin + p);
    } catch {
      continue;
    }
    if (u.origin !== origin) continue;
    if (
      /^\/(assets|images|videos)\//.test(u.pathname) ||
      /\.(webp|jpg|png|svg|mp4|xml|txt|webmanifest)$/.test(u.pathname)
    )
      continue;
    if (!seen.has(u.pathname)) queue.push(u.pathname);
  }
}
const pages = [...seen.values()];
// link + asset checks
const broken = [];
const checked = new Map();
async function status(u) {
  if (!checked.has(u)) {
    try {
      checked.set(u, (await get(u, { method: "HEAD" })).status);
    } catch {
      checked.set(u, 0);
    }
  }
  return checked.get(u);
}
for (const p of pages) {
  for (const a of new Set(p.anchors)) {
    if (/^(tel:|mailto:|#)/.test(a)) continue;
    const u = new URL(a, origin + p.path);
    if (u.origin !== origin) continue;
    const s = await status(u.origin + u.pathname);
    if (s >= 400 || s === 0) broken.push({ page: p.path, link: a, status: s });
  }
  for (const i of p.imgs) {
    if (!i.src || i.src.startsWith("data:")) continue;
    const u = new URL(i.src, origin);
    if (u.origin !== origin) continue;
    const s = await status(u.href);
    if (s >= 400 || s === 0) broken.push({ page: p.path, img: i.src, status: s });
  }
}
console.log(`pages crawled: ${pages.length}; broken links/assets: ${broken.length}`);
const row = (p) =>
  `${String(p.status)} ${p.path.padEnd(42)} h1=${p.h1.length} canon=${p.canonical.join("|") || "-"} robots=${p.robots.join("|") || "-"} xrt=${p.xRobots ?? "-"} ld=${JSON.stringify(p.ldTypes)} words=${p.words} noAlt=${p.noAlt}`;
pages.forEach((p) => console.log(row(p)));
if (broken.length) console.log(JSON.stringify(broken, null, 1));
const titles = pages.map((p) => p.title),
  descs = pages.map((p) => p.description[0]);
console.log(
  "duplicate titles:",
  titles.filter((t, i) => titles.indexOf(t) !== i),
  "duplicate descriptions:",
  descs.filter((t, i) => descs.indexOf(t) !== i),
);
if (outFile) writeFileSync(outFile, JSON.stringify({ origin, pages, broken }, null, 1));
