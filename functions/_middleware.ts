import { resolveSiteOrigin, SITE_ORIGIN } from "../lib/site-origin";

/**
 * The old production host sunsup-dv4.pages.dev moves to SITE_ORIGIN with a 301, same path and query.
 * SITE_ORIGIN defaults to https://stylish.sunsup.me. A Pages runtime binding of the same name overrides it.
 * Branch previews (<branch>.sunsup-dv4.pages.dev, <hash>.sunsup-dv4.pages.dev) are a different host and stay as they are.
 * Renamed pages move with a 301 on the same host. Repeated slashes and /index.html fold onto the trailing-slash URL first.
 * Next's static export also writes an RSC payload at index.txt beside each page. Those files stay fetchable for the
 * client router and answer with noindex. This lives here and not in public/_redirects, because Pages does not apply
 * _redirects to requests that run Functions, and this middleware runs on every path.
 *
 * A 301 from stylish.sunsup.me to a new domain is not enabled. See docs/domain-move.md.
 */

const OLD_HOST = "sunsup-dv4.pages.dev";

type PagesEnv = {
  SITE_ORIGIN?: string;
};

function productionOrigin(env: PagesEnv | undefined): string {
  const raw = env?.SITE_ORIGIN?.trim();
  if (!raw) {
    return SITE_ORIGIN;
  }
  try {
    return resolveSiteOrigin(raw);
  } catch {
    return SITE_ORIGIN;
  }
}

/** Old path, with and without the trailing slash, to its new path. */
export const MOVED: Record<string, string> = {
  "/ba/nomanai-hito/": "/ba/okurimono/",
  "/ba/nomanai-hito": "/ba/okurimono/",
  "/drink/sanpellegrino-limonata-pet/": "/drink/sanpellegrino-limonata/",
  "/drink/sanpellegrino-limonata-pet": "/drink/sanpellegrino-limonata/",
  "/drink/kirin-namacha-400/": "/drink/namacha-525/",
  "/drink/kirin-namacha-400": "/drink/namacha-525/",
  "/drink/pokka-kireto-155/": "/drink/pokka-kireto-lemon/",
  "/drink/pokka-kireto-155": "/drink/pokka-kireto-lemon/",
  "/drink/pokka-kireto-wlemon/": "/drink/pokka-kireto-wlemon-500/",
  "/drink/pokka-kireto-wlemon": "/drink/pokka-kireto-wlemon-500/",
};

type PagesContext = {
  request: Request;
  next: () => Promise<Response>;
  env?: PagesEnv;
};

/** Collapse repeated slashes and fold /index.html onto the directory URL. */
export function normalizePathname(pathname: string): string {
  let path = pathname.replace(/\/{2,}/g, "/");
  if (path.endsWith("/index.html")) {
    path = path.slice(0, -"index.html".length) || "/";
  }
  return path;
}

/**
 * Pathname plus search to 301 to, or null when the request is already on a canonical path.
 * Moved slugs win over the folded form, so an old slug with a double slash goes straight to the kept URL.
 */
/** Canonical page routes that must end in a trailing slash (avoids Pages 308 relative redirects and 2-hop chains). */
const PAGE_ROUTE_NO_SLASH = /^\/(?:about|drink|drink\/[a-z0-9-]+|category\/[a-z0-9-]+|ba\/[a-z0-9-]+|tag\/[a-z0-9-]+)$/;

export function redirectPath(pathname: string, search = ""): string | null {
  const normalized = normalizePathname(pathname);
  const canonical = PAGE_ROUTE_NO_SLASH.test(normalized) ? `${normalized}/` : normalized;
  const target = MOVED[normalized] ?? MOVED[canonical] ?? (canonical !== pathname ? canonical : null);
  if (!target) {
    return null;
  }
  return `${target}${search}`;
}

/** RSC flight payload written next to each exported page. Not /robots.txt or /llms.txt. */
export function isRscPayload(pathname: string): boolean {
  return pathname === "/index.txt" || pathname.endsWith("/index.txt");
}

/**
 * `/llms.txt` and the IndexNow key file are served through this middleware
 * (`_routes.json` includes `/*`), so `public/_headers` does not apply.
 * Keep the key path in sync with lib/indexnow.ts (check-llms.mjs verifies both).
 */
const INDEXNOW_KEY_PATH = "/915edea2a857c3f5461378b2b94e0001d376490b71d65131a69b89d6650c2984.txt";

export function llmsContentType(pathname: string, status: number): string | null {
  if (status !== 200) {
    return null;
  }
  if (pathname !== "/llms.txt" && pathname !== INDEXNOW_KEY_PATH) {
    return null;
  }
  return "text/plain; charset=utf-8";
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const url = new URL(context.request.url);
  const redirected = redirectPath(url.pathname, url.search);
  if (url.hostname === OLD_HOST) {
    const path = redirected ?? `${url.pathname}${url.search}`;
    return new Response(null, {
      status: 301,
      headers: { location: `${productionOrigin(context.env)}${path}`, "cache-control": "public, max-age=86400" },
    });
  }
  if (redirected) {
    return new Response(null, {
      status: 301,
      headers: { location: `${url.origin}${redirected}`, "cache-control": "public, max-age=86400" },
    });
  }
  const response = await context.next();
  const plainType = llmsContentType(url.pathname, response.status);
  if (plainType) {
    const headers = new Headers(response.headers);
    headers.set("content-type", plainType);
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }
  if (!isRscPayload(url.pathname)) {
    return response;
  }
  const headers = new Headers(response.headers);
  headers.set("x-robots-tag", "noindex");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
