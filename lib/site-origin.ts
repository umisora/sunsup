/**
 * Public origin of STYLISH!.
 *
 * Set SITE_ORIGIN or NEXT_PUBLIC_SITE_ORIGIN at build time to an absolute
 * http(s) origin with no path, query, or hash. Unset, every caller keeps
 * https://stylish.sunsup.me, which is what production serves today.
 *
 * Next inlines NEXT_PUBLIC_SITE_HOSTNAME from this value (see next.config.ts)
 * so the browser hostname check matches. Pages Functions do not see build-time
 * process.env; they read the runtime binding of the same SITE_ORIGIN name.
 */

export const DEFAULT_SITE_ORIGIN = "https://stylish.sunsup.me";

function envString(name: "SITE_ORIGIN" | "NEXT_PUBLIC_SITE_ORIGIN"): string | undefined {
  if (typeof process === "undefined" || typeof process.env === "undefined") {
    return undefined;
  }
  const value = process.env[name];
  if (typeof value !== "string") {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

/** Absolute http(s) origin with no userinfo, path, query, or hash. */
export function resolveSiteOrigin(value: string): string {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`SITE_ORIGIN is not an absolute URL: ${value}`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`SITE_ORIGIN must be http or https: ${value}`);
  }
  if (url.username !== "" || url.password !== "") {
    throw new Error(`SITE_ORIGIN must not include userinfo: ${value}`);
  }
  if (url.search !== "" || url.hash !== "") {
    throw new Error(`SITE_ORIGIN must not include a query or hash: ${value}`);
  }
  if (url.pathname !== "/" && url.pathname !== "") {
    throw new Error(`SITE_ORIGIN must not include a path: ${value}`);
  }
  return url.origin;
}

function configuredOrigin(): string | undefined {
  const site = envString("SITE_ORIGIN");
  const pub = envString("NEXT_PUBLIC_SITE_ORIGIN");
  if (!site && !pub) {
    return undefined;
  }
  const resolvedSite = site ? resolveSiteOrigin(site) : undefined;
  const resolvedPublic = pub ? resolveSiteOrigin(pub) : undefined;
  if (resolvedSite && resolvedPublic && resolvedSite !== resolvedPublic) {
    throw new Error(
      `SITE_ORIGIN (${resolvedSite}) and NEXT_PUBLIC_SITE_ORIGIN (${resolvedPublic}) must be the same origin`,
    );
  }
  return resolvedSite ?? resolvedPublic;
}

export const SITE_ORIGIN = configuredOrigin() ?? DEFAULT_SITE_ORIGIN;
export const SITE_HOSTNAME = new URL(SITE_ORIGIN).hostname;
export const DEFAULT_SITE_HOSTNAME = new URL(DEFAULT_SITE_ORIGIN).hostname;
