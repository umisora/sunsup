// Sets NEXT_PUBLIC_SITE_HOSTNAME before a Node check imports lib/web-analytics.ts.
// Next inlines that name at build time; this import does the same for the checks.
import { SITE_HOSTNAME } from "../lib/site-origin.ts";

if (!process.env.NEXT_PUBLIC_SITE_HOSTNAME?.trim()) {
  process.env.NEXT_PUBLIC_SITE_HOSTNAME = SITE_HOSTNAME;
}
