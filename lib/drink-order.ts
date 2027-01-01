// Client-side ordering for drink lists: seasonal lean, then a daily rotation.
// The static HTML keeps the fixed discoveryRank order for search engines.

import { resolveSeasonEntry } from "./seasonal-cards";

export type OrderInfo = { tier: 0 | 1 | 2 | 3; seasons: string[]; category: string };
export type OrderTable = Record<string, OrderInfo>;

export type ListSource = "seasonal_front" | "rotated" | "recent_row";

/** Calendar season id in effect now (Asia/Tokyo), honouring ?season= for QA, or null when no season is on. */
export function activeSeasonId(options?: { now?: Date; search?: string }): string | null {
  const resolved = resolveSeasonEntry(options);
  return resolved ? resolved.entry.id : null;
}

/** YYYY-MM-DD in Asia/Tokyo. The daily rotation seed. */
export function tokyoDateKey(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return get("year") + "-" + get("month") + "-" + get("day");
}

function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic Fisher-Yates shuffle. Same seed, same order. */
export function seededShuffle<T>(items: readonly T[], seedText: string): T[] {
  const out = items.slice();
  const rand = mulberry32(hashSeed(seedText));
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const a = out[i] as T;
    out[i] = out[j] as T;
    out[j] = a;
  }
  return out;
}

export type OrderedItem<T> = { item: T; source: "seasonal_front" | "rotated" };

/**
 * Order one list (a category shelf):
 * 1. drinks with a real still that match the active season, shuffled for the day;
 * 2. the other office-entry / real-still drinks, shuffled for the day;
 * 3. drinks without a real still, then demoted drinks, each shuffled for the day.
 * Tiers follow discoveryRank, so drinks without a still and demoted drinks stay at the end.
 * With no active season, step 1 is empty.
 */
export function orderList<T extends { slug: string }>(
  items: readonly T[],
  table: OrderTable,
  options: { seasonId: string | null; dateKey: string; listId: string },
): OrderedItem<T>[] {
  const tierOf = (item: T) => table[item.slug]?.tier ?? 1;
  const seasonal = (item: T) =>
    options.seasonId !== null && tierOf(item) <= 1 && (table[item.slug]?.seasons ?? []).includes(options.seasonId);
  const seed = (bucket: string) => options.dateKey + "|" + options.listId + "|" + bucket;
  const front = items.filter((item) => seasonal(item));
  const lead = items.filter((item) => !seasonal(item) && tierOf(item) <= 1);
  const noStill = items.filter((item) => tierOf(item) === 2);
  const demoted = items.filter((item) => tierOf(item) === 3);
  return [
    ...seededShuffle(front, seed("season")).map((item) => ({ item, source: "seasonal_front" as const })),
    ...seededShuffle(lead, seed("lead")).map((item) => ({ item, source: "rotated" as const })),
    ...seededShuffle(noStill, seed("nostill")).map((item) => ({ item, source: "rotated" as const })),
    ...seededShuffle(demoted, seed("demoted")).map((item) => ({ item, source: "rotated" as const })),
  ];
}

// ---- recently viewed, kept in this browser only ----

export const RECENT_KEY = "stylish:drink-dwell";
const RECENT_CAP = 20;
const RECENT_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
export const RECENT_SHOWN = 4;

export type DwellEntry = { slug: string; dwell: number; at: number };

export function readDwell(storage: Pick<Storage, "getItem">, now: number = Date.now()): DwellEntry[] {
  try {
    const raw: unknown = JSON.parse(storage.getItem(RECENT_KEY) ?? "[]");
    if (!Array.isArray(raw)) {
      return [];
    }
    return raw.filter(
      (entry): entry is DwellEntry =>
        typeof entry?.slug === "string" &&
        typeof entry?.dwell === "number" &&
        typeof entry?.at === "number" &&
        now - entry.at <= RECENT_MAX_AGE_MS,
    );
  } catch {
    return [];
  }
}

/** Add visible time spent on a drink page. Keeps at most 20 drinks. */
export function addDwell(storage: Pick<Storage, "getItem" | "setItem">, slug: string, ms: number, now: number = Date.now()): void {
  if (!(ms > 0)) {
    return;
  }
  try {
    const entries = readDwell(storage, now);
    const found = entries.find((entry) => entry.slug === slug);
    if (found) {
      found.dwell += ms;
      found.at = now;
    } else {
      entries.push({ slug, dwell: ms, at: now });
    }
    const kept = entries
      .sort((a, b) => b.at - a.at)
      .slice(0, RECENT_CAP);
    storage.setItem(RECENT_KEY, JSON.stringify(kept));
  } catch {
    // storage blocked or full: nothing is remembered
  }
}

/** Up to 4 drinks: longest total dwell first, then the most recently seen. */
export function recentPicks(entries: readonly DwellEntry[], count = RECENT_SHOWN): DwellEntry[] {
  return entries
    .slice()
    .sort((a, b) => b.dwell - a.dwell || b.at - a.at)
    .slice(0, count);
}
