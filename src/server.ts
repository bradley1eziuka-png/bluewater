import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { isProductionHost, robotsTxt, sitemapXml } from "./lib/seo-files";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// The hostname the visitor actually used (Vercel forwards it; fall back to the request URL).
function requestHost(request: Request): string {
  return (
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    new URL(request.url).host
  );
}

// Only the production domain is indexable. Every other host (localhost, *.vercel.app previews and
// aliases, unknown hosts) is served noindex via header and meta tag, and robots.txt disallows crawling.
async function markNoindex(response: Response): Promise<Response> {
  const headers = new Headers(response.headers);
  headers.set("x-robots-tag", "noindex, nofollow");
  const type = headers.get("content-type") ?? "";
  if (!type.includes("text/html"))
    return new Response(response.body, { status: response.status, headers });
  const html = (await response.text()).replace(
    /<head>/i,
    '<head><meta name="robots" content="noindex, nofollow"/>',
  );
  headers.delete("content-length");
  return new Response(html, { status: response.status, headers });
}

const TEXT_HEADERS = { "cache-control": "public, max-age=0, s-maxage=3600" };

async function handle(request: Request, env: unknown, ctx: unknown): Promise<Response> {
  const url = new URL(request.url);
  const host = requestHost(request);
  const production = isProductionHost(host);
  if (url.pathname === "/robots.txt") {
    return new Response(robotsTxt(host), {
      headers: { "content-type": "text/plain; charset=utf-8", ...TEXT_HEADERS },
    });
  }
  if (url.pathname === "/sitemap.xml") {
    if (!production) return markNoindex(new Response("Not found", { status: 404 }));
    return new Response(sitemapXml(), {
      headers: { "content-type": "application/xml; charset=utf-8", ...TEXT_HEADERS },
    });
  }
  const handler = await getServerEntry();
  const response = await handler.fetch(request, env, ctx);
  return production ? response : markNoindex(response);
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const response = await handle(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
