"use client";

import shelf from "@/data/drink-shelf.json";
import { DrinkShelf, type DrinkShelfItem } from "@/design-system/components/DrinkShelf/DrinkShelf";

const SHELVES: Record<string, readonly DrinkShelfItem[]> = shelf;

/**
 * Compact name-and-size links. The catalog is imported here, not received as
 * props and not rendered as server children of Motion: either of those copies
 * every card into the RSC payload. Category pages keep the pictured shelf.
 */
export function DrinkIndexShelf({ id, count }: { id: string; count: number }) {
  const drinks = SHELVES[id];
  if (!drinks || drinks.length !== count) {
    throw new Error(`drink shelf ${id} does not match the catalog (${drinks?.length ?? 0} vs ${count})`);
  }
  return <DrinkShelf drinks={drinks} lite />;
}
