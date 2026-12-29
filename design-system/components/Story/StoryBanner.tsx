import Link from "next/link";
import type { CSSProperties } from "react";
import type { StoryImageSpec } from "./types";
import styles from "./StoryBanner.module.css";

function storySrcSet(image: StoryImageSpec): string {
  return image.widths.map((w) => `${image.basePath}-${w}.webp ${w}w`).join(", ");
}

function largestSrc(image: StoryImageSpec): string {
  const largest = image.widths[image.widths.length - 1];
  return `${image.basePath}-${largest}.webp`;
}

type StoryBannerProps = {
  id: string;
  place: string;
  href: string;
  eyebrow?: string;
  title: string;
  buttonLabel: string;
  image: StoryImageSpec;
};

/**
 * Full-width editorial banner on catalog drink pages linking to the maker's story-surface page.
 * Scopes regional colors via data-place="<slug>" without switching the surrounding catalog surface.
 */
export function StoryBanner({
  id,
  place,
  href,
  eyebrow = "このドリンクのつくり手",
  title,
  buttonLabel,
  image,
}: StoryBannerProps) {
  const imgStyle: CSSProperties | undefined = image.position ? { objectPosition: image.position } : undefined;

  return (
    <div className={styles.banner} data-place={place} data-story-banner="true" data-reveal>
      <div className={styles.media} aria-hidden="true">
        <img
          src={largestSrc(image)}
          srcSet={storySrcSet(image)}
          sizes="(max-width: 767px) calc(100vw - 40px), min(1168px, 92vw)"
          width={image.width}
          height={image.height}
          alt=""
          loading="lazy"
          decoding="async"
          className={styles.image}
          style={imgStyle}
        />
      </div>
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.content}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
        <Link href={href} className={styles.cta}>
          <span>{buttonLabel}</span>
          <span className={styles.arrow} aria-hidden="true">
            <svg viewBox="0 0 24 12">
              <path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
        </Link>
      </div>
    </div>
  );
}
