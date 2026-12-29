import type { CSSProperties, ReactNode } from "react";
import { cx } from "../../cx";
import styles from "./Story.module.css";
import type {
  SeasonItem,
  StoryBandTone,
  StoryFactItem,
  StoryImageSpec,
  StoryPhotoCreditItem,
  StorySourceItem,
} from "./types";

function storySrcSet(image: StoryImageSpec): string {
  return image.widths.map((w) => `${image.basePath}-${w}.webp ${w}w`).join(", ");
}

function largestSrc(image: StoryImageSpec): string {
  const largest = image.widths[image.widths.length - 1];
  return `${image.basePath}-${largest}.webp`;
}

const HERO_SIZES = "(max-width: 767px) 150vw, 100vw";

/** Hoisted into <head> by Next: discover the hero LCP WebP image before CSS. */
export function PreloadStoryImage({ image, sizes = HERO_SIZES }: { image: StoryImageSpec; sizes?: string }) {
  return <link rel="preload" as="image" imageSrcSet={storySrcSet(image)} imageSizes={sizes} fetchPriority="high" />;
}

type StoryThemeProps = {
  place: string;
  children: ReactNode;
};

/** Wraps a regional story page with data-surface="story" and data-place="<slug>". */
export function StoryTheme({ place, children }: StoryThemeProps) {
  return (
    <article data-surface="story" data-place={place} className={styles.story}>
      {children}
    </article>
  );
}

type StoryHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  lead: string;
  image: StoryImageSpec;
  titleId?: string;
};

/** Full-bleed opening photograph with scrim and Mincho headline. Image loads eagerly for LCP. */
export function StoryHero({ eyebrow, title, subtitle, lead, image, titleId = "story-hero-title" }: StoryHeroProps) {
  const imgStyle: CSSProperties | undefined = image.position ? { objectPosition: image.position } : undefined;
  return (
    <>
      <header className={styles.hero} aria-labelledby={titleId}>
        <div className={styles.heroMedia}>
          <img
            src={largestSrc(image)}
            srcSet={storySrcSet(image)}
            sizes={HERO_SIZES}
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className={styles.heroImage}
            style={imgStyle}
          />
        </div>
        <div className={styles.heroScrim} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}>{eyebrow}</p>
            <h1 id={titleId} className={styles.heroTitle}>
              {title}
            </h1>
            <p className={styles.heroSubtitle}>{subtitle}</p>
            <p className={styles.heroLead}>{lead}</p>
          </div>
        </div>
      </header>
      <div className={styles.heroCreditBar}>
        <div className={styles.heroCreditInner}>
          <span className={styles.captionText}>{image.caption}</span>
          <span className={styles.captionCredit}>
            <a
              href={image.credit.commonsUrl}
              className={styles.creditLink}
              target="_blank"
              rel="nofollow noopener noreferrer"
            >
              {image.credit.creditText}
            </a>
          </span>
        </div>
      </div>
    </>
  );
}

const BAND_TONE: Record<StoryBandTone, string> = {
  paper: styles.tonePaper,
  tint: styles.toneTint,
  deep: styles.toneDeep,
};

type StoryBandProps = {
  tone: StoryBandTone;
  id?: string;
  labelledBy?: string;
  label?: string;
  flushTop?: boolean;
  divider?: boolean;
  children: ReactNode;
};

/** Full-width story section that switches surface tone (paper / tint / deep) as the reader scrolls. */
export function StoryBand({
  tone,
  id,
  labelledBy,
  label,
  flushTop = false,
  divider = false,
  children,
}: StoryBandProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={label}
      className={cx(styles.band, BAND_TONE[tone], flushTop && styles.bandFlushTop, divider && styles.bandDivider)}
    >
      {children}
    </section>
  );
}

type StoryChapterHeadProps = {
  id: string;
  number: string;
  title: string;
  kicker?: string;
  wide?: boolean;
};

export function StoryChapterHead({ id, number, title, kicker, wide = false }: StoryChapterHeadProps) {
  return (
    <header className={cx(styles.chapterHead, wide && styles.chapterHeadWide)}>
      <div className={styles.chapterMeta}>
        <span className={styles.chapterNumber} aria-hidden="true">
          {number}
        </span>
        <span className={styles.chapterRule} aria-hidden="true" />
        {kicker ? <span className={styles.chapterKicker}>{kicker}</span> : null}
      </div>
      <h2 id={id} className={styles.chapterTitle}>
        {title}
      </h2>
    </header>
  );
}

type StoryProseProps = {
  paragraphs: readonly string[];
  variant?: "body" | "intro";
};

export function StoryProse({ paragraphs, variant = "body" }: StoryProseProps) {
  return (
    <div className={cx(styles.prose, variant === "intro" && styles.introProse)}>
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

type StoryFigureLayout = "full" | "wide" | "inset" | "inline";

const FIGURE_LAYOUT: Record<StoryFigureLayout, string> = {
  full: styles.figureFull,
  wide: styles.figureWide,
  inset: styles.figureInset,
  inline: styles.figureInline,
};

const FIGURE_SIZES: Record<StoryFigureLayout, string> = {
  full: "100vw",
  wide: "(max-width: 767px) 100vw, min(960px, 92vw)",
  inset: "(max-width: 767px) calc(100vw - 40px), 740px",
  inline: "(max-width: 959px) calc(100vw - 40px), 440px",
};

type StoryFigureProps = {
  image: StoryImageSpec;
  layout?: StoryFigureLayout;
  /** Explicit CSS aspect-ratio override (e.g. "3 / 2", "4 / 3"). Prevents CLS. */
  aspectRatio?: string;
  /** Blends the bottom edge of a full-bleed photo into the current StoryBand background. */
  blendBottom?: boolean;
  priority?: boolean;
};

/** Editorial photograph with responsive WebP srcset, explicit aspect ratio, caption, and credit link. */
export function StoryFigure({
  image,
  layout = "wide",
  aspectRatio,
  blendBottom = false,
  priority = false,
}: StoryFigureProps) {
  const frameStyle: CSSProperties | undefined = aspectRatio
    ? { aspectRatio }
    : layout === "inset" || layout === "inline"
      ? { aspectRatio: `${image.width} / ${image.height}` }
      : undefined;
  const imgStyle: CSSProperties | undefined = image.position ? { objectPosition: image.position } : undefined;

  return (
    <figure className={cx(styles.figure, FIGURE_LAYOUT[layout], blendBottom && styles.figureFullBlend)}>
      <div className={styles.figureFrame} style={frameStyle}>
        <img
          src={largestSrc(image)}
          srcSet={storySrcSet(image)}
          sizes={FIGURE_SIZES[layout]}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className={styles.figureImage}
          style={imgStyle}
        />
      </div>
      <figcaption className={styles.figureCaption}>
        <span className={styles.captionText}>{image.caption}</span>
        <span className={styles.captionCredit}>
          <a
            href={image.credit.commonsUrl}
            className={styles.creditLink}
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            {image.credit.creditText}
          </a>
        </span>
      </figcaption>
    </figure>
  );
}

type StoryQuoteProps = {
  quote: string;
  speaker: string;
  sourceLabel: string;
  sourceHref: string;
};

/** Pull quote highlighting a producer's actual words with attribution and source link. */
export function StoryQuote({ quote, speaker, sourceLabel, sourceHref }: StoryQuoteProps) {
  return (
    <figure className={styles.quote}>
      <blockquote className={styles.quoteText}>{quote}</blockquote>
      <figcaption className={styles.quoteFooter}>
        — {speaker}（
        <a href={sourceHref} className={styles.quoteSourceLink} target="_blank" rel="nofollow noopener noreferrer">
          {sourceLabel}
        </a>
        ）
      </figcaption>
    </figure>
  );
}

type StoryFactsStripProps = {
  items: readonly StoryFactItem[];
  label?: string;
};

/** Three symbolic numbers of the place set in Cormorant Garamond with Japanese units. */
export function StoryFactsStrip({ items, label = "土地の数字" }: StoryFactsStripProps) {
  return (
    <ul className={styles.factsStrip} aria-label={label}>
      {items.map((item) => (
        <li key={`${item.prefix ?? ""}${item.number}${item.suffix ?? ""}`} className={styles.factItem}>
          <div className={styles.factValue}>
            {item.segments ? (
              item.segments.map((seg, index) => (
                <span key={`${index}-${seg.text}`} className={seg.kind === "number" ? styles.factNumber : styles.factSuffix}>
                  {seg.text}
                </span>
              ))
            ) : (
              <>
                {item.prefix ? <span className={styles.factPrefix}>{item.prefix}</span> : null}
                <span className={styles.factNumber}>{item.number}</span>
                {item.suffix ? <span className={styles.factSuffix}>{item.suffix}</span> : null}
              </>
            )}
          </div>
          <p className={styles.factDesc}>{item.description}</p>
        </li>
      ))}
    </ul>
  );
}

type SeasonStripProps = {
  heading: string;
  items: readonly SeasonItem[];
};

/** Year-round harvest rhythm: vertical timeline on phones, 4-column horizontal progression on desktop. */
export function SeasonStrip({ heading, items }: SeasonStripProps) {
  return (
    <div className={styles.seasonPanel}>
      <div className={styles.seasonHeader}>
        <h3 className={styles.seasonHeading}>{heading}</h3>
      </div>
      <ol className={styles.seasonList} data-count={items.length}>
        {items.map((item) => (
          <li key={`${item.period ?? ""}-${item.title}`} className={cx(styles.seasonItem, item.highlight && styles.seasonHighlight)}>
            {item.period ? <span className={styles.seasonPeriod}>{item.period}</span> : null}
            <p className={styles.seasonTitle}>{item.title}</p>
            <p className={styles.seasonDesc}>{item.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

type StoryCreditsProps = {
  sourcesHeading?: string;
  sources: readonly StorySourceItem[];
  photosHeading?: string;
  photoCredits: readonly StoryPhotoCreditItem[];
  derivativeNotice?: string;
};

/** Quiet editorial footer block listing research sources and photo licenses. */
export function StoryCredits({
  sourcesHeading = "出典",
  sources,
  photosHeading = "写真クレジット・ライセンス",
  photoCredits,
  derivativeNotice,
}: StoryCreditsProps) {
  return (
    <div className={styles.credits}>
      <div className={styles.creditGroup}>
        <h2 className={styles.creditHeading}>{sourcesHeading}</h2>
        <ul className={styles.creditList}>
          {sources.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                className={styles.sourceAnchor}
                target="_blank"
                rel={source.shop ? "sponsored nofollow noopener noreferrer" : "nofollow noopener noreferrer"}
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.creditGroup}>
        <h2 className={styles.creditHeading}>{photosHeading}</h2>
        <ul className={styles.creditList}>
          {photoCredits.map((photo) => (
            <li key={photo.commonsUrl} className={styles.creditRow}>
              <span className={styles.creditSubject}>{photo.subject}</span>
              <span className={styles.creditMeta}>
                <span>{photo.creditText}</span>
                <a
                  href={photo.commonsUrl}
                  className={styles.sourceAnchor}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  Wikimedia Commons
                </a>
                <a
                  href={photo.licenseUrl}
                  className={styles.sourceAnchor}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  {photo.licenseName}
                </a>
              </span>
              {photo.note ? <span>{photo.note}</span> : null}
            </li>
          ))}
        </ul>
        {derivativeNotice ? <p className={styles.creditNote}>{derivativeNotice}</p> : null}
      </div>
    </div>
  );
}

export { styles as storyStyles };
export type {
  SeasonItem,
  StoryBandTone,
  StoryFactItem,
  StoryFactSegment,
  StoryImageCredit,
  StoryImageSpec,
  StoryPhotoCreditItem,
  StorySourceItem,
} from "./types";
