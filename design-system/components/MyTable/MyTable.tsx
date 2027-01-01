"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { cx } from "../../cx";
import { MobileCarouselControls } from "../Carousel/MobileCarouselControls";
import carouselStyles from "../Carousel/MobileCarouselControls.module.css";
import { useMobileCarousel } from "../Carousel/useMobileCarousel";
import { ExternalPhoto, StillLife } from "../StillLife/StillLife";
import { SoftBreak } from "../Text/Text";
import defaultSlugs from "@/data/drink-slugs.json";
import { readDwell, recentPicks, RECENT_SHOWN, type DwellEntry } from "@/lib/drink-order";
import styles from "./MyTable.module.css";

const DEFAULT_KNOWN = new Set<string>(defaultSlugs);

export type TableDrink = {
  slug: string;
  name: string;
  stillUrl: string;
  category: string;
};

const SAVED = "sunsup:table";
const RECENT = "sunsup:recent";
const RECENT_KEPT = 12;
const CHANGE = "sunsup:table-change";

function read(key: string): TableDrink[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is TableDrink => typeof item?.slug === "string") : [];
  } catch {
    return [];
  }
}

function write(key: string, drinks: TableDrink[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(drinks));
    window.dispatchEvent(new Event(CHANGE));
  } catch {
    // storage full or blocked: the table simply stays as it was
  }
}

function useStored(key: string): TableDrink[] {
  const [drinks, setDrinks] = useState<TableDrink[]>([]);
  useEffect(() => {
    const sync = () => setDrinks(read(key));
    sync();
    window.addEventListener(CHANGE, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE, sync);
      window.removeEventListener("storage", sync);
    };
  }, [key]);
  return drinks;
}

/** Save this drink in this browser only. Also notes the visit for 最近見たドリンク. */
export function TableToggle({ drink }: { drink: TableDrink }) {
  const saved = useStored(SAVED);
  const on = saved.some((item) => item.slug === drink.slug);

  useEffect(() => {
    const recent = read(RECENT).filter((item) => item.slug !== drink.slug);
    write(RECENT, [drink, ...recent].slice(0, RECENT_KEPT));
  }, [drink]);

  const toggle = useCallback(() => {
    const current = read(SAVED);
    const next = current.some((item) => item.slug === drink.slug)
      ? current.filter((item) => item.slug !== drink.slug)
      : [drink, ...current];
    write(SAVED, next);
  }, [drink]);

  return (
    <button type="button" className={cx(styles.toggle, on && styles.on)} aria-pressed={on} onClick={toggle}>
      <span className={styles.toggleMark} aria-hidden="true">
        <svg viewBox="0 0 12 12">
          {on ? (
            <path d="M1.5 6.5 4.5 9.5 10.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          ) : (
            <path d="M6 1v10M1 6h10" fill="none" stroke="currentColor" strokeWidth="1.4" />
          )}
        </svg>
      </span>
      {on ? "お気に入り済み" : "お気に入りに追加"}
    </button>
  );
}

function Strip({ title, drinks, note, tracked = false }: { title: string; drinks: readonly TableDrink[]; note?: string; tracked?: boolean }) {
  const { trackRef, index, canPrev, canNext, goPrev, goNext, onKeyDown } = useMobileCarousel<HTMLUListElement>(drinks.length);

  return (
    <section className={styles.strip} aria-label={title}>
      <header className={styles.head}>
        <h2 className={styles.title}>{title}</h2>
        <span className={styles.count}>{drinks.length}</span>
        {note ? <p className={styles.note}>{note}</p> : null}
      </header>
      <div className={carouselStyles.carousel} onKeyDown={onKeyDown}>
        <ul ref={trackRef} className={styles.row}>
          {drinks.map((drink, index) => (
            <li key={drink.slug} className={styles.item}>
              <Link href={`/drink/${drink.slug}/`} className={styles.card}
                data-list-slug={tracked ? drink.slug : undefined}
                data-list-position={tracked ? index + 1 : undefined}
                data-list-source={tracked ? "recent_row" : undefined}
              >
                {drink.stillUrl ? (
                  <span className={styles.thumb}>
                    <StillLife ratio="fill" radius="sm" fit="plinth">
                      <ExternalPhoto src={drink.stillUrl} alt={drink.name} sizes="(max-width: 767px) calc(100vw - 40px), 148px" />
                    </StillLife>
                  </span>
                ) : null}
                <span className={styles.category}>{drink.category}</span>
                <span className={styles.name}>
                  <SoftBreak text={drink.name} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <MobileCarouselControls
          index={index}
          count={drinks.length}
          canPrev={canPrev}
          canNext={canNext}
          onPrev={goPrev}
          onNext={goNext}
        />
      </div>
    </section>
  );
}

/** お気に入り and 最近見たドリンク, from this browser. Renders nothing for a first visit. */
export function TableShelf({ exclude, known, byDwell = false }: { exclude?: string; known?: readonly string[]; byDwell?: boolean }) {
  const allowed = known ? new Set(known) : DEFAULT_KNOWN;
  const visible = (item: TableDrink) => !allowed || allowed.has(item.slug);
  const saved = useStored(SAVED).filter(visible);
  const storedRecent = useStored(RECENT).filter((item) => item.slug !== exclude && visible(item));
  const [dwell, setDwell] = useState<DwellEntry[]>([]);
  useEffect(() => {
    if (!byDwell) return;
    const sync = () => {
      try {
        setDwell(readDwell(window.localStorage));
      } catch {
        setDwell([]);
      }
    };
    sync();
    window.addEventListener(CHANGE, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE, sync);
      window.removeEventListener("storage", sync);
    };
  }, [byDwell]);
  let recent = storedRecent;
  if (byDwell) {
    const bySlug = new Map(storedRecent.map((item) => [item.slug, item]));
    const ranked = recentPicks(dwell.filter((entry) => bySlug.has(entry.slug)), RECENT_SHOWN)
      .map((entry) => bySlug.get(entry.slug))
      .filter((item): item is TableDrink => Boolean(item));
    // Older visits recorded before dwell tracking follow, in their existing order.
    const rankedSlugs = new Set(ranked.map((item) => item.slug));
    recent = [...ranked, ...storedRecent.filter((item) => !rankedSlugs.has(item.slug))].slice(0, RECENT_SHOWN);
  }
  if (saved.length === 0 && recent.length === 0) {
    return null;
  }
  return (
    <div className={styles.shelf}>
      {saved.length > 0 ? <Strip title="お気に入り" drinks={saved} note="このブラウザにだけ保存されます。" /> : null}
      {recent.length > 0 ? <Strip title="最近見たドリンク" drinks={recent} tracked={byDwell} /> : null}
    </div>
  );
}
