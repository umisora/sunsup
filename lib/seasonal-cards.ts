// Plain JSON imports (no `with { type: "json" }`) for Wrangler 3.114 esbuild compatibility.
import calendarData from "../data/seasonal-calendar.json";
import cutoutData from "../data/drink-cutouts.json";

export type SeasonalDateRange = {
  start: string;
  end: string;
};

export type SeasonalMotionKind =
  | "newyear-e"
  | "winter"
  | "ume"
  | "sakura"
  | "shinryoku"
  | "natsuyasumi"
  | "hanabi"
  | "matsuri"
  | "beach"
  | "koyo"
  | "otera"
  | "christmas";

export type SeasonalVariantArt = {
  /** CSS object-position for standard vertical bottles/cans. */
  position: string;
  /** CSS object-position when a wider product is rendered, keeping art clear where possible. */
  widePosition?: string;
  safeZone?: {
    sunLeft?: boolean;
    cranesRight?: boolean;
  };
};

export type SeasonalVariant = {
  id: string;
  label: string;
  motion: SeasonalMotionKind;
  plate: string;
  plate400: string;
  art?: SeasonalVariantArt;
};

export type SeasonalCalendarEntry = {
  id: string;
  label: string;
  enabled: boolean;
  start: string;
  end: string;
  extraRanges?: readonly SeasonalDateRange[];
  plannedVariants?: readonly string[];
  variants: readonly SeasonalVariant[];
};

export type SeasonalCalendarConfig = {
  timeZone: string;
  seasons: readonly SeasonalCalendarEntry[];
};

export type ActiveSeasonalCard = {
  seasonId: string;
  variant: SeasonalVariant;
};

export type DrinkCutoutInfo = {
  width: number;
  height: number;
  w480: number;
  w800: number;
  wide?: boolean;
};

type DrinkCutoutManifest = {
  note?: string;
  drinks: Record<string, DrinkCutoutInfo>;
};

export const SEASONAL_CALENDAR = calendarData as SeasonalCalendarConfig;
const CUTOUT_MANIFEST = cutoutData as DrinkCutoutManifest;

export const NONE_SEASONAL_VARIANT = "none";

/** Allowlist of valid seasonal_variant analytics values, derived purely from data/seasonal-calendar.json. */
export const ALLOWED_SEASONAL_VARIANTS: ReadonlySet<string> = new Set([
  NONE_SEASONAL_VARIANT,
  ...SEASONAL_CALENDAR.seasons.flatMap((entry) => entry.variants.map((variant) => variant.id)),
]);

/** Format a Date as "MM-DD" in the calendar's timezone (Asia/Tokyo). */
export function tokyoMonthDay(date: Date, timeZone = SEASONAL_CALENDAR.timeZone || "Asia/Tokyo"): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const month = parts.find((part) => part.type === "month")?.value ?? "01";
  const day = parts.find((part) => part.type === "day")?.value ?? "01";
  return `${month}-${day}`;
}

/** Inclusive MM-DD check supporting year-wrapping ranges such as 12-31..01-07. */
export function isDateInRange(mmdd: string, start: string, end: string): boolean {
  if (start <= end) {
    return mmdd >= start && mmdd <= end;
  }
  return mmdd >= start || mmdd <= end;
}

function entryMatchesMonthDay(entry: SeasonalCalendarEntry, mmdd: string): boolean {
  if (isDateInRange(mmdd, entry.start, entry.end)) {
    return true;
  }
  return (entry.extraRanges ?? []).some((range) => isDateInRange(mmdd, range.start, range.end));
}

function parseSeasonParam(search: string | undefined): string | null {
  if (!search) {
    return null;
  }
  try {
    const raw = new URLSearchParams(search).get("season");
    const trimmed = raw?.trim().toLowerCase() ?? "";
    return trimmed || null;
  } catch {
    return null;
  }
}

export function isTopPagePath(pathname: string): boolean {
  return pathname === "/" || pathname === "" || pathname === "/index.html";
}

/**
 * Resolve which calendar entry (and optional forced variant) applies for a date and query string.
 * `?season=<id>` forces a season id or variant id for QA (if it has art variants);
 * `?season=none` disables seasonal art.
 */
export function resolveSeasonEntry(options?: {
  now?: Date;
  search?: string;
  calendar?: SeasonalCalendarConfig;
}): { entry: SeasonalCalendarEntry; forcedVariant?: SeasonalVariant } | null {
  const calendar = options?.calendar ?? SEASONAL_CALENDAR;
  const forced = parseSeasonParam(options?.search);
  if (forced !== null) {
    if (forced === NONE_SEASONAL_VARIANT || forced === "off" || forced === "0") {
      return null;
    }
    const bySeason = calendar.seasons.find((entry) => entry.id === forced);
    if (bySeason) {
      return bySeason.variants.length > 0 ? { entry: bySeason } : null;
    }
    for (const entry of calendar.seasons) {
      const variant = entry.variants.find((item) => item.id === forced);
      if (variant) {
        return { entry, forcedVariant: variant };
      }
    }
    return null;
  }

  const now = options?.now ?? new Date();
  const mmdd = tokyoMonthDay(now, calendar.timeZone || "Asia/Tokyo");
  const matched = calendar.seasons.find(
    (entry) => entry.enabled && entry.variants.length > 0 && entryMatchesMonthDay(entry, mmdd),
  );
  return matched ? { entry: matched } : null;
}

/** Pick one active seasonal variant (random when a season has multiple active variants). */
export function pickSeasonalVariant(options?: {
  now?: Date;
  search?: string;
  random?: () => number;
  calendar?: SeasonalCalendarConfig;
}): ActiveSeasonalCard | null {
  const resolved = resolveSeasonEntry(options);
  if (!resolved) {
    return null;
  }
  const { entry, forcedVariant } = resolved;
  if (forcedVariant) {
    return { seasonId: entry.id, variant: forcedVariant };
  }
  const variants = entry.variants;
  if (variants.length === 0) {
    return null;
  }
  if (variants.length === 1) {
    const only = variants[0];
    return only ? { seasonId: entry.id, variant: only } : null;
  }
  const roll = options?.random ?? Math.random;
  const index = Math.min(variants.length - 1, Math.max(0, Math.floor(roll() * variants.length)));
  const picked = variants[index] ?? variants[0];
  return picked ? { seasonId: entry.id, variant: picked } : null;
}

let cachedKey: string | null = null;
let cachedPick: ActiveSeasonalCard | null = null;

/** Reset cached per-pageview random variant pick (for tests). */
export function resetPageviewSeasonalCache(): void {
  cachedKey = null;
  cachedPick = null;
}

/**
 * Stable per-pageview seasonal variant for the top page.
 * All top-page carousels and the $pageview analytics event read the same pick.
 */
export function resolvePageviewSeasonal(options?: {
  pathname?: string;
  search?: string;
  now?: Date;
  random?: () => number;
}): ActiveSeasonalCard | null {
  const pathname = options?.pathname ?? (typeof window !== "undefined" ? window.location.pathname : "/");
  if (!isTopPagePath(pathname)) {
    return null;
  }
  const search = options?.search ?? (typeof window !== "undefined" ? window.location.search : "");
  const now = options?.now ?? new Date();
  const forced = parseSeasonParam(search) ?? "";
  const mmdd = tokyoMonthDay(now);
  const key = `${mmdd}|${forced}`;
  if (cachedKey === key) {
    return cachedPick;
  }
  cachedKey = key;
  cachedPick = pickSeasonalVariant({ now, search, random: options?.random });
  return cachedPick;
}

/** Analytics value for `seasonal_variant`: active variant id on top page, otherwise `'none'`. */
export function seasonalVariantForPageview(options?: {
  pathname?: string;
  search?: string;
  now?: Date;
}): string {
  return resolvePageviewSeasonal(options)?.variant.id ?? NONE_SEASONAL_VARIANT;
}

/** Season-independent cutout allowlist lookup. Returns undefined when the drink should fall back to normal card. */
export function drinkCutout(slug: string): DrinkCutoutInfo | undefined {
  return CUTOUT_MANIFEST.drinks[slug];
}

export function drinkCutoutUrl(slug: string): string | undefined {
  return drinkCutout(slug) ? `/drinks/cutouts/800/${slug}.webp` : undefined;
}

export function drinkCutoutSrcSet(slug: string): string | undefined {
  const info = drinkCutout(slug);
  if (!info) {
    return undefined;
  }
  if (info.w480 === info.w800) {
    return `/drinks/cutouts/800/${slug}.webp ${info.w800}w`;
  }
  return `/drinks/cutouts/480/${slug}.webp ${info.w480}w, /drinks/cutouts/800/${slug}.webp ${info.w800}w`;
}
