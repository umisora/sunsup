"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  drinkCutout,
  resolvePageviewSeasonal,
  type ActiveSeasonalCard,
} from "@/lib/seasonal-cards";
import { cx } from "../../cx";
import { MobileCarouselControls } from "../Carousel/MobileCarouselControls";
import carouselStyles from "../Carousel/MobileCarouselControls.module.css";
import { useMobileCarousel } from "../Carousel/useMobileCarousel";
import { SeasonalStillLife } from "../StillLife/SeasonalStillLife";
import { ExternalPhoto, StillLife } from "../StillLife/StillLife";
import { SoftBreak } from "../Text/Text";
import styles from "./DrinkShowcase.module.css";

/** Rendered card width: a full-width swipe card on phones, a grid column once wide. */
const SHOWCASE_SIZES = "(max-width: 767px) calc(100vw - 40px), (max-width: 959px) 40vw, 220px";

/** /drinks/season/<file>.webp → its 480w / 800w / 1200w srcset (scripts/build-drink-thumbs.py). */
function seasonSrcSet(src: string): string | undefined {
  const match = /^\/drinks\/season\/([a-z0-9-]+_(?:spring|summer|autumn|winter)\.webp)$/.exec(src);
  return match
    ? `/drinks/season/480/${match[1]} 480w, /drinks/season/800/${match[1]} 800w, ${src} 1200w`
    : undefined;
}

export type DrinkShowcaseItem = {
  slug: string;
  name: string;
  size: string;
  stillUrl: string;
  /** An opaque seasonal studio still. When set it fills the card instead of the cutout on its plinth. */
  seasonUrl?: string;
  /** Small label over the name, e.g. the category. */
  label?: string;
  /** Client-side list ordering: shown position (1-based) and why the drink is there. */
  listPosition?: number;
  listSource?: string;
};

type DrinkShowcaseProps = {
  drinks: readonly DrinkShowcaseItem[];
  /** Columns once wide. Narrow screens always run two. */
  columns?: 3 | 4;
  label?: string;
  /**
   * Cards fade in on scroll. Turn off for lists that mount after the page's motion is set up
   * (the top-page stories): GSAP never sees those, so they would stay hidden on wide screens.
   */
  stagger?: boolean;
  /** Enable calendar-driven seasonal card art on top-page carousels (SSR stays on normal plinth). */
  seasonalCards?: boolean;
};

/** A short, curated run of drinks: still on its plinth, name beneath. Without a still the card is text only. */
export function DrinkShowcase({ drinks, columns = 3, label, stagger = true, seasonalCards = false }: DrinkShowcaseProps) {
  const { trackRef, index, canPrev, canNext, goPrev, goNext, onKeyDown } = useMobileCarousel<HTMLUListElement>(drinks.length);
  const [seasonal, setSeasonal] = useState<ActiveSeasonalCard | null>(null);

  useEffect(() => {
    if (!seasonalCards) {
      return;
    }
    setSeasonal(resolvePageviewSeasonal());
  }, [seasonalCards]);

  return (
    <div className={carouselStyles.carousel} onKeyDown={onKeyDown}>
      <ul ref={trackRef} className={cx(styles.grid, columns === 4 && styles.four)} aria-label={label}>
        {drinks.map((drink) => {
          const cutout = seasonal ? drinkCutout(drink.slug) : undefined;
          return (
            <li key={drink.slug} className={styles.item} data-stagger-item={stagger || undefined}>
              <Link
                href={`/drink/${drink.slug}/`}
                className={styles.card}
                data-list-slug={drink.listSource ? drink.slug : undefined}
                data-list-position={drink.listPosition}
                data-list-source={drink.listSource}
              >
                {seasonal && cutout ? (
                  <SeasonalStillLife
                    slug={drink.slug}
                    alt={drink.name}
                    sizes={SHOWCASE_SIZES}
                    variant={seasonal.variant}
                    cutout={cutout}
                  />
                ) : drink.seasonUrl ? (
                  <StillLife ratio="4:5" radius="md" fit="cover" hoverZoom>
                    <img
                      src={drink.seasonUrl}
                      srcSet={seasonSrcSet(drink.seasonUrl)}
                      sizes={SHOWCASE_SIZES}
                      alt={drink.name}
                      width={1200}
                      height={1200}
                      loading="lazy"
                      decoding="async"
                      data-season-still={drink.slug}
                    />
                  </StillLife>
                ) : drink.stillUrl ? (
                  <StillLife ratio="4:5" radius="md" fit="plinth">
                    <ExternalPhoto src={drink.stillUrl} alt={drink.name} sizes={SHOWCASE_SIZES} />
                  </StillLife>
                ) : null}
                <span className={cx(styles.copy, !drink.stillUrl && !drink.seasonUrl && styles.plain)}>
                  {drink.label ? <span className={styles.label}>{drink.label}</span> : null}
                  <span className={styles.name}>
                    <SoftBreak text={drink.name} />
                  </span>
                  <span className={styles.size}>{drink.size}</span>
                </span>
              </Link>
            </li>
          );
        })}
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
  );
}
