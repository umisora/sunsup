"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import shelf from "@/data/drink-shelf.json";
import orderTable from "@/data/drink-order.json";
import { ExternalPhoto, StillLife } from "@/design-system/components/StillLife/StillLife";
import { SoftBreak } from "@/design-system/components/Text/Text";
import styles from "@/design-system/components/MyTable/MyTable.module.css";
import { readDwell, recentPicks, type OrderTable } from "@/lib/drink-order";

type ShelfDrink = { slug: string; name: string; size: string; stillUrl: string };

const BY_SLUG = new Map<string, ShelfDrink>(
  Object.values(shelf as Record<string, ShelfDrink[]>).flat().map((drink) => [drink.slug, drink]),
);
const ORDER = orderTable as OrderTable;

/**
 * 「前に見たドリンク」: up to 4 drinks this browser spent the longest time on,
 * from the dwell log kept in localStorage. Rendered only after mount, and only
 * when there is history, so the server HTML is unchanged.
 */
export function RecentDrinksRow() {
  const [drinks, setDrinks] = useState<ShelfDrink[]>([]);

  useEffect(() => {
    const picks = recentPicks(readDwell(window.localStorage))
      .map((entry) => BY_SLUG.get(entry.slug))
      .filter((drink): drink is ShelfDrink => Boolean(drink));
    setDrinks(picks);
  }, []);

  if (drinks.length === 0) {
    return null;
  }

  return (
    <div className={styles.shelf} data-recent-row>
      <section className={styles.strip} aria-label="前に見たドリンク">
        <header className={styles.head}>
          <h2 className={styles.title}>前に見たドリンク</h2>
          <span className={styles.count}>{drinks.length}</span>
        </header>
        <ul className={styles.row}>
          {drinks.map((drink, index) => (
            <li key={drink.slug} className={styles.item}>
              <Link
                href={`/drink/${drink.slug}/`}
                className={styles.card}
                data-list-slug={drink.slug}
                data-list-position={index + 1}
                data-list-source="recent_row"
              >
                {drink.stillUrl ? (
                  <span className={styles.thumb}>
                    <StillLife ratio="fill" radius="sm" fit="plinth">
                      <ExternalPhoto src={drink.stillUrl} alt={drink.name} sizes="(max-width: 767px) calc(100vw - 40px), 148px" />
                    </StillLife>
                  </span>
                ) : null}
                <span className={styles.category}>{ORDER[drink.slug]?.category ?? ""}</span>
                <span className={styles.name}>
                  <SoftBreak text={drink.name} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
