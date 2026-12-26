/**
 * Index scope for published drink pages. data/index-scope.json is the only
 * switch: mode "all" leaves every published drink indexable; mode "focused"
 * noindexes published drinks that are not in keep and drops them from
 * sitemap-drinks.xml. Pages stay live either way.
 */
import scope from "../data/index-scope.json";
import { loadDrinks } from "./drinks";

export type IndexScopeMode = "all" | "focused";

export type IndexScope = {
  mode: IndexScopeMode;
  keep: readonly string[];
};

function isMode(value: unknown): value is IndexScopeMode {
  return value === "all" || value === "focused";
}

function fail(message: string): never {
  throw new Error(`data/index-scope.json: ${message}`);
}

/** Validate a raw index-scope object against the published drink slugs. */
export function parseIndexScope(raw: unknown, published: ReadonlySet<string>): IndexScope {
  if (raw == null || typeof raw !== "object" || Array.isArray(raw)) {
    fail("must be an object with mode and keep");
  }
  const mode = "mode" in raw ? raw.mode : undefined;
  const keep = "keep" in raw ? raw.keep : undefined;
  if (!isMode(mode)) {
    fail(`mode must be "all" or "focused", got ${JSON.stringify(mode)}`);
  }
  if (!Array.isArray(keep) || keep.some((slug) => typeof slug !== "string" || slug === "")) {
    fail("keep must be an array of drink slugs");
  }
  const seen = new Set<string>();
  for (const slug of keep) {
    if (seen.has(slug)) {
      fail(`keep repeats ${slug}`);
    }
    seen.add(slug);
  }
  const unknown = keep.filter((slug) => !published.has(slug));
  if (unknown.length > 0) {
    fail(`keep lists unpublished or unknown slug${unknown.length === 1 ? "" : "s"}: ${unknown.join(", ")}`);
  }
  return { mode, keep };
}

/** Parsed and validated index scope. Unknown keep slugs and an invalid mode throw. */
export function loadIndexScope(): IndexScope {
  return parseIndexScope(scope, new Set(loadDrinks().map((drink) => drink.slug)));
}

let cache: { mode: IndexScopeMode; keep: ReadonlySet<string> } | null = null;

function resolved(): { mode: IndexScopeMode; keep: ReadonlySet<string> } {
  if (cache) {
    return cache;
  }
  const scopeValue = loadIndexScope();
  cache = { mode: scopeValue.mode, keep: new Set(scopeValue.keep) };
  return cache;
}

/** True when this published drink should carry robots noindex and leave the drink sitemap. */
export function drinkNoindex(slug: string): boolean {
  const { mode, keep } = resolved();
  switch (mode) {
    case "all":
      return false;
    case "focused":
      return !keep.has(slug);
    default: {
      const exhaustive: never = mode;
      throw new Error(`data/index-scope.json: unhandled mode ${exhaustive}`);
    }
  }
}

export function indexScopeMode(): IndexScopeMode {
  return resolved().mode;
}
