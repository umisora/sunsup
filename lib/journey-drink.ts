// Client-side daily drink for the 「02 ドリンク」 journey step.
import { activeSeasonId, tokyoDateKey, seededShuffle } from "./drink-order";

export type JourneyDrink = { slug: string; seasons: readonly string[] };

function rawPick(pool: readonly JourneyDrink[], now: Date, search: string | undefined): JourneyDrink[] {
  const seasonId = activeSeasonId({ now, search });
  const seasonal = seasonId === null ? [] : pool.filter((drink) => drink.seasons.includes(seasonId));
  const candidates = seasonal.length > 0 ? seasonal : pool;
  const shuffled = seededShuffle(candidates, (seasonId ?? "none") + "|journey");
  if (shuffled.length === 0) return [];
  const day = Math.floor(new Date(tokyoDateKey(now) + "T00:00:00Z").getTime() / 86400000);
  const at = day % shuffled.length;
  return [shuffled[at], shuffled[(at + 1) % shuffled.length]].filter((d): d is JourneyDrink => Boolean(d));
}

/** Seasonal drinks first; each day moves to the next drink in a fixed shuffle of that pool. With no season, the whole pool rotates. */
export function dailyJourneyDrink(pool: readonly JourneyDrink[], options: { now?: Date; search?: string } = {}): string | null {
  const now = options.now ?? new Date();
  const today = rawPick(pool, now, options.search);
  if (today.length === 0) return null;
  const previous = rawPick(pool, new Date(now.getTime() - 86400000), options.search)[0];
  if (today[0] && previous && today[0].slug === previous.slug && today.length > 1) {
    return today[1]?.slug ?? today[0].slug;
  }
  return today[0]?.slug ?? null;
}
