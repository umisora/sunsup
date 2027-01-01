"use client";

import { useEffect, useState, type ReactNode } from "react";
import orderTable from "@/data/drink-order.json";
import { DrinkShowcase, type DrinkShowcaseItem } from "@/design-system/components/DrinkShowcase/DrinkShowcase";
import { activeSeasonId, orderList, tokyoDateKey, type OrderTable } from "@/lib/drink-order";

const ORDER = orderTable as OrderTable;

type Item = DrinkShowcaseItem & { listPosition?: number; listSource?: string };

/**
 * The office page carousel 「この飲み会のドリンク」: one drink per category, in a
 * fixed order in the HTML. After hydration the cards are ordered like the
 * /drink/ shelves: seasonal matches first, then the day's rotation.
 */
export function OfficeDrinkList({ drinks, label }: { drinks: readonly DrinkShowcaseItem[]; label: string }): ReactNode {
  const [shown, setShown] = useState<readonly Item[]>(drinks);

  useEffect(() => {
    const ordered = orderList(drinks, ORDER, {
      seasonId: activeSeasonId({ search: window.location.search }),
      dateKey: tokyoDateKey(),
      listId: "office",
    });
    setShown(ordered.map(({ item, source }, index) => ({ ...item, listPosition: index + 1, listSource: source })));
  }, [drinks]);

  return <DrinkShowcase label={label} drinks={shown} />;
}
