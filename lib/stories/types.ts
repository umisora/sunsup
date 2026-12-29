import type {
  SeasonItem,
  StoryBandTone,
  StoryFactItem,
  StoryImageSpec,
  StoryPhotoCreditItem,
  StorySourceItem,
} from "@/design-system";

export type StoryOgImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

export type StoryBlock =
  | {
      kind: "figure";
      image: StoryImageSpec;
      layout: "full" | "wide" | "inset";
      aspectRatio?: string;
      blendBottom?: boolean;
    }
  | {
      kind: "chapterHead";
      id: string;
      number: string;
      title: string;
      kicker?: string;
    }
  | {
      kind: "prose";
      paragraphs: readonly string[];
      variant?: "body" | "intro";
    }
  | {
      kind: "quote";
      quote: string;
      speaker: string;
      sourceLabel: string;
      sourceHref: string;
    }
  | {
      kind: "facts";
      items: readonly StoryFactItem[];
      label?: string;
    }
  | {
      kind: "seasons";
      heading: string;
      items: readonly SeasonItem[];
    }
  | {
      kind: "spread";
      paragraphs: readonly string[];
      image: StoryImageSpec;
      aspectRatio?: string;
    };

export type StorySectionBand = {
  tone: StoryBandTone;
  labelledBy?: string;
  label?: string;
  flushTop?: boolean;
  blocks: readonly StoryBlock[];
};

export type MakerStoryData = {
  /** Matches Producer.slug and [data-place="<slug>"] in themes.css. */
  place: string;
  /** Short place name used in cross-link labels: "<shortPlace>の話を読む" / "<shortPlace>の話". */
  shortPlace: string;
  heroImage: StoryImageSpec;
  ogImage: StoryOgImage;
  hero: {
    eyebrow: string;
    title: string;
    /** Optional phrase segmentation matching title verbatim for clean Japanese line breaks. */
    titlePhrases?: readonly string[];
    subtitle: string;
    lead: string;
  };
  /** Editorial story bands (intro + chapters 01..04). */
  bands: readonly StorySectionBand[];
  /** Chapter 05: bridge to DrinkShowcase. */
  drinksChapter: {
    number: string;
    title: string;
    lead: string;
    showcaseLabel: string;
    columns?: 3 | 4;
    bannerImage?: {
      image: StoryImageSpec;
      layout: "full" | "wide";
      aspectRatio?: string;
      blendBottom?: boolean;
    };
  };
  sources: readonly StorySourceItem[];
  photoCredits: readonly StoryPhotoCreditItem[];
  derivativeNotice?: string;
};
