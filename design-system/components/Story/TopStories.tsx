import Link from "next/link";
import type { CSSProperties } from "react";
import { cx } from "../../cx";
import { Phrase } from "../Text/Text";
import type { StoryImageCredit, StoryImageSpec } from "./types";
import styles from "./TopStories.module.css";

export type TopStoryCardItem = {
  slug: string;
  href: string;
  makerName: string;
  title: string;
  titlePhrases?: readonly string[];
  readLabel: string;
  image: StoryImageSpec;
};

export type TopStoryLinkItem = {
  slug: string;
  href: string;
  name: string;
};

type TopStoriesProps = {
  featured: readonly TopStoryCardItem[];
  others: readonly TopStoryLinkItem[];
};

const FEATURED_FIRST_SIZES = "(min-width: 900px) min(375px, calc((100vw - 132px) / 3)), calc(100vw - 40px)";
const FEATURED_SIDE_SIZES = "(min-width: 900px) min(375px, calc((100vw - 132px) / 3)), calc((100vw - 40px) * 0.42)";

function storySrcSet(image: StoryImageSpec): string {
  return image.widths.map((w) => `${image.basePath}-${w}.webp ${w}w`).join(", ");
}

function fallbackSrc(image: StoryImageSpec): string {
  const preferred = image.widths.includes(960) ? 960 : image.widths[image.widths.length - 1];
  return `${image.basePath}-${preferred}.webp`;
}

function parseCreditParts(credit: StoryImageCredit): { author: string; source: string } | null {
  const match = /^Photo:\s*(.+?)\s*\([^/]+\/\s*(.+)\)$/.exec(credit.creditText);
  if (!match) {
    return null;
  }
  return { author: match[1], source: match[2] };
}

function StoryCreditLine({ credit }: { credit: StoryImageCredit }) {
  const parts = parseCreditParts(credit);
  if (!parts) {
    return (
      <p className={styles.credit}>
        <a href={credit.commonsUrl} className={styles.creditLink} target="_blank" rel="nofollow noopener noreferrer">
          {credit.creditText}
        </a>
      </p>
    );
  }
  return (
    <p className={styles.credit}>
      Photo:{" "}
      <a href={credit.commonsUrl} className={styles.creditLink} target="_blank" rel="nofollow noopener noreferrer">
        {parts.author}
      </a>{" "}
      (
      <a href={credit.licenseUrl} className={styles.creditLink} target="_blank" rel="nofollow noopener noreferrer">
        {credit.licenseName}
      </a>{" "}
      / {parts.source})
    </p>
  );
}

/**
 * Top-page maker stories band directly below the hero.
 * Uses the dark story band tokens and scopes each featured card to its maker's regional palette.
 */
export function TopStories({ featured, others }: TopStoriesProps) {
  return (
    <section id="maker-stories" className={styles.section} data-place="umaji" aria-labelledby="maker-stories-title">
      <div className={styles.inner}>
        <h2 id="maker-stories-title" className={styles.heading}>
          つくり手の話を読む
        </h2>

        <div className={styles.grid}>
          {featured.map((card, index) => {
            const imgStyle: CSSProperties | undefined = card.image.position
              ? { objectPosition: card.image.position }
              : undefined;
            return (
              <article
                key={card.slug}
                className={cx(styles.article, index === 0 && styles.first)}
                data-place={card.slug}
              >
                <Link
                  href={card.href}
                  className={styles.card}
                  data-story-slug={card.slug}
                  data-story-source="top_card"
                  data-story-position={index}
                >
                  <div className={styles.media}>
                    <img
                      src={fallbackSrc(card.image)}
                      srcSet={storySrcSet(card.image)}
                      sizes={index === 0 ? FEATURED_FIRST_SIZES : FEATURED_SIDE_SIZES}
                      width={card.image.width}
                      height={card.image.height}
                      alt={card.image.alt}
                      loading="lazy"
                      decoding="async"
                      className={styles.photo}
                      style={imgStyle}
                    />
                  </div>
                  <div className={styles.body}>
                    <p className={styles.maker}>{card.makerName}</p>
                    <h3 className={styles.cardTitle}>
                      {card.titlePhrases
                        ? card.titlePhrases.map((phrase) => <Phrase key={phrase}>{phrase}</Phrase>)
                        : card.title}
                    </h3>
                    <span className={styles.read}>{card.readLabel}</span>
                  </div>
                </Link>
                <StoryCreditLine credit={card.image.credit} />
              </article>
            );
          })}
        </div>

        <p className={styles.creditNote}>
          写真はトリミングして掲載しています。CC BY-SA 4.0の写真は、トリミング後も同じライセンスです。
        </p>

        <div className={styles.rest}>
          <h3 className={styles.otherHead}>ほかのつくり手の話</h3>
          <ul className={styles.otherList}>
            {others.map((item, index) => (
              <li key={item.slug} className={styles.otherItem}>
                <Link
                  href={item.href}
                  className={styles.otherLink}
                  data-story-slug={item.slug}
                  data-story-source="top_list"
                  data-story-position={index}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
