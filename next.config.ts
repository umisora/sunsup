import { spawnSync } from "node:child_process";
import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { SITE_HOSTNAME, SITE_ORIGIN } from "./lib/site-origin";

// NEXT_PHASE is not set yet when this file loads; the phase argument is.
function runNodeScript(script: string): void {
  const result = spawnSync(
    process.execPath,
    ["--experimental-strip-types", "--import", "./scripts/register-ts.mjs", script],
    { stdio: "inherit" },
  );
  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(`${script} exited with status ${result.status}`);
  }
}

export default function nextConfig(phase: string): NextConfig {
  // Shelf data for /drink/ and any other importer of data/drink-shelf.json.
  runNodeScript("scripts/build-drink-shelf.mts");
  if (phase === PHASE_PRODUCTION_BUILD) {
    // `output: "export"` cannot serve a sitemap or llms.txt route. Write them
    // into public/ before Next copies public/ into out/.
    runNodeScript("scripts/build-sitemaps.mjs");
    runNodeScript("scripts/build-llms.mjs");
  }
  return {
    env: {
      // Inlined into the browser bundle. When SITE_ORIGIN is unset these are
      // the default strings, so the minifier keeps the same hostname literal.
      NEXT_PUBLIC_SITE_ORIGIN: SITE_ORIGIN,
      NEXT_PUBLIC_SITE_HOSTNAME: SITE_HOSTNAME,
    },
    output: "export",
    trailingSlash: true,
    images: {
      unoptimized: true,
    },
    reactStrictMode: true,
  };
}
