"use client";

import { useEffect, useState } from "react";
import shelf from "@/data/drink-shelf.json";
import orderTable from "@/data/drink-order.json";
import { DrinkShelf, type DrinkShelfItem } from "@/design-system/components/DrinkShelf/DrinkShelf";
import { activeSeasonId, orderList, tokyoDateKey, type OrderTable } from "@/lib/drink-order";

const SHELVES: Record<string, readonly DrinkShelfItem[]> = shelf;
const ORDER = orderTable as OrderTable;

/**
 * Compact name-and-size links. The catalog is imported here, not received as
 * props and not rendered as server children of Motion: either of those copies
 * every card into the RSC payload. Category pages keep the pictured shelf.
 *
 * The server HTML keeps the fixed order. After hydration the shelf moves
 * seasonal drinks to the front and rotates the rest for the day (Asia/Tokyo).
 */
export function DrinkIndexShelf({ id, count }: { id: string; count: number }) {
  const drinks = SHELVES[id];
  if (!drinks || drinks.length !== count) {
    throw new Error(`drink shelf ${id} does not match the catalog (${drinks?.length ?? 0} vs ${count})`);
  }
  const [shown, setShown] = useState<readonly DrinkShelfItem[]>(drinks);

  useEffect(() => {
    const ordered = orderList(drinks, ORDER, {
      seasonId: activeSeasonId({ search: window.location.search }),
      dateKey: tokyoDateKey(),
      listId: id,
    });
    setShown(ordered.map(({ item, source }, index) => ({ ...item, listPosition: index + 1, listSource: source })));
  }, [drinks, id]);

  return <DrinkShelf drinks={shown} lite />;
}
