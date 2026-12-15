# Moving STYLISH! to another domain

Nothing here changes the live host. The built site stays on `https://stylish.sunsup.me` until a build sets `SITE_ORIGIN`. Do not change DNS, affiliate IDs, or Rakuten links as part of this switch.

## What reads the origin

`lib/site-origin.ts` is the only place the default origin is chosen. `SITE_ORIGIN` is `https://stylish.sunsup.me` when both environment variables below are unset. `SITE_HOSTNAME` is that origin's host.

| Output | Where it is read |
| --- | --- |
| Canonical, Open Graph, Twitter | `metadataBase` in `app/layout.tsx`. Relative canonicals, `og:url`, `og:image`, and Twitter tags are resolved from `SITE_ORIGIN`. |
| JSON-LD `@id` and `url` | `lib/jsonld.ts`, `lib/categories.ts`, `lib/scenes.ts`, `lib/tags.ts`, and the page files that pass absolute URLs. |
| Sitemaps | `scripts/build-sitemaps.mjs` via `SITE_ORIGIN`. |
| `robots.txt` `Sitemap:` line | `app/robots.ts`. |
| `/llms.txt` | `lib/llms.ts`. |
| Absolute share links | `ShareRow` URLs built with `SITE_ORIGIN`. In-page navigation stays root-relative (`/drink/...`). |
| IndexNow host | `lib/indexnow.ts` (`INDEXNOW_HOST`). The key file is only the key string; it does not contain the host. |
| PostHog hostname filter | `lib/web-analytics.ts`. Next inlines `NEXT_PUBLIC_SITE_HOSTNAME` from `SITE_HOSTNAME` at build time. |
| `sunsup-dv4.pages.dev` → production 301 | `functions/_middleware.ts`. The target is `SITE_ORIGIN`, or the Pages runtime binding `SITE_ORIGIN` when that is set. |
| Metrics report default host | `scripts/metrics-report.mjs` (`--host`, default `SITE_HOSTNAME`). |

There is no RSS or Atom feed.

`/api/view` and `/api/click` do not hardcode the host. They accept a beacon when the `Origin` header's host equals the request host, and they store that request host. Preview hosts stay in D1 under `*.pages.dev`. After a move, the new host is a different `host` value; old rows stay under `stylish.sunsup.me`.

`docs/analytics.md` and `docs/seo/gsc-index-causes-2026-11.md` still name `stylish.sunsup.me` as the host they were written about.

## How to switch

1. Pick the new origin. It must be `http:` or `https:`, with no userinfo, path, query, or hash. A trailing slash is accepted and dropped.
2. Build with one variable. If both are set, they must be the same origin.

   ```sh
   SITE_ORIGIN=https://example.com npm run build
   ```

   `NEXT_PUBLIC_SITE_ORIGIN` is accepted as the same switch. GitHub Actions passes repository variables `SITE_ORIGIN` and `NEXT_PUBLIC_SITE_ORIGIN` into `npm run build` (empty means the default). The Pages Git build must set `SITE_ORIGIN` on the Production build environment. A Pages runtime variable does not reach the static HTML.
3. Set the Pages **runtime** variable `SITE_ORIGIN` to the same origin so `functions/_middleware.ts` sends `sunsup-dv4.pages.dev` to the new host. Leave it unset until the switch; the worker then keeps `https://stylish.sunsup.me`.
4. Deploy that build to the new host. Submit IndexNow again (`scripts/ping-indexnow.mjs`) so the new host is in the payload. The key file path does not change.
5. Point DNS only when you mean to serve the new host. This repository does not change DNS.

An invalid `SITE_ORIGIN` fails the build. The static export is not published with a half-applied host.

## Redirect plan

Do this only after the new host is serving this site, with the same paths. Leave it off while `stylish.sunsup.me` is still the live site.

- 301 every URL on `https://stylish.sunsup.me` to the same path and query on the new host.
- Keep the URL structure, including trailing slashes (`/`, `/drink/<slug>/`, `/ba/<scene>/`, `/category/<id>/`, `/tag/mutou/`, `/about/`).
- Keep those redirects for at least 180 days.
- Then use Search Console Change of Address from the old property to the new one.

`public/_redirects` does not apply: `functions/_middleware.ts` runs on every path. The rule below is an example only. It is not in the middleware, and it is not active.

```ts
// Example only. Do not enable while https://stylish.sunsup.me is the live site.
// LEGACY_HOST is the host being left. SITE_ORIGIN is the new origin from lib/site-origin.ts.
// const LEGACY_HOST = "stylish.sunsup.me";
// if (url.hostname === LEGACY_HOST && LEGACY_HOST !== new URL(SITE_ORIGIN).hostname) {
//   const path = redirected ?? `${url.pathname}${url.search}`;
//   return new Response(null, {
//     status: 301,
//     headers: {
//       location: `${SITE_ORIGIN}${path}`,
//       "cache-control": "public, max-age=86400",
//     },
//   });
// }
```
