import type { StoryImageSpec } from "@/design-system";
import { getProducer, producerPath } from "../producers";
import { AOREN_STORY_DATA } from "./aoren";
import { DYDO_STORY_DATA } from "./dydo";
import { EHIME_INRYO_STORY_DATA } from "./ehime-inryo";
import { KIMINO_STORY_DATA } from "./kimino";
import { KIMURA_STORY_DATA } from "./kimura";
import { KIRIN_STORY_DATA } from "./kirin";
import { POKKA_SAPPORO_STORY_DATA } from "./pokka-sapporo";
import { RINGO_WORK_STORY_DATA } from "./ringo-work";
import { TOMINAGA_STORY_DATA } from "./tominaga";
import type { MakerStoryData } from "./types";
import { UMAJI_STORY_DATA } from "./umaji";

export type ProducerStoryMeta = {
  /** Matches Producer.slug and [data-place="<slug>"] in themes.css. */
  slug: string;
  /** Short place name used in cross-link labels: "<shortPlace>の話を読む" / "<shortPlace>の話". */
  shortPlace: string;
  /** The story page's H1 headline. */
  title: string;
  /** Story hero photograph used in banners and floating thumbnails. */
  heroImage: StoryImageSpec;
  /** Canonical path to the story page. */
  href: string;
};

const ALL_STORY_PAGES: readonly MakerStoryData[] = [
  EHIME_INRYO_STORY_DATA,
  KIMINO_STORY_DATA,
  AOREN_STORY_DATA,
  RINGO_WORK_STORY_DATA,
  UMAJI_STORY_DATA,
  KIMURA_STORY_DATA,
  TOMINAGA_STORY_DATA,
  DYDO_STORY_DATA,
  KIRIN_STORY_DATA,
  POKKA_SAPPORO_STORY_DATA,
];

const STORY_PAGES_BY_SLUG: Readonly<Record<string, MakerStoryData>> = Object.fromEntries(
  ALL_STORY_PAGES.map((story) => [story.place, story]),
);

function toStoryMeta(story: MakerStoryData): ProducerStoryMeta {
  return {
    slug: story.place,
    shortPlace: story.shortPlace,
    title: story.hero.title,
    heroImage: story.heroImage,
    href: producerPath({ slug: story.place }),
  };
}

/**
 * Makers whose /maker/<slug>/ page runs on the story surface (data-surface="story").
 * Adding a new maker here automatically enables cross-link banners and floating pills on its drink pages.
 */
export const PRODUCER_STORIES: Readonly<Record<string, ProducerStoryMeta>> = Object.fromEntries(
  ALL_STORY_PAGES.map((story) => [story.place, toStoryMeta(story)]),
);

export function storyForProducer(slug: string): ProducerStoryMeta | null {
  return PRODUCER_STORIES[slug] ?? null;
}

export function storyPageForProducer(slug: string): MakerStoryData | null {
  return STORY_PAGES_BY_SLUG[slug] ?? null;
}

export type TopStoryCard = {
  slug: string;
  href: string;
  makerName: string;
  title: string;
  titlePhrases?: readonly string[];
  readLabel: string;
  image: StoryImageSpec;
};

export type TopStoryLink = {
  slug: string;
  href: string;
  name: string;
};

type FeaturedStorySpec = {
  slug: string;
  makerName?: string;
  readName?: string;
};

const TOP_FEATURED_STORIES: readonly FeaturedStorySpec[] = [
  { slug: "umaji", makerName: "馬路村農協", readName: "馬路村" },
  { slug: "ehime-inryo" },
  { slug: "aoren" },
];

const TOP_OTHER_STORIES: readonly { slug: string; useShortPlace?: boolean }[] = [
  { slug: "kimino" },
  { slug: "ringo-work" },
  { slug: "kimura" },
  { slug: "tominaga" },
  { slug: "dydo", useShortPlace: true },
  { slug: "kirin" },
  { slug: "pokka-sapporo" },
];

/** Featured maker story cards and remaining maker links for the top page section. */
export function topStoryShowcase(): { featured: readonly TopStoryCard[]; others: readonly TopStoryLink[] } {
  const featured: TopStoryCard[] = TOP_FEATURED_STORIES.map((spec) => {
    const story = STORY_PAGES_BY_SLUG[spec.slug];
    const producer = getProducer(spec.slug);
    if (!story || !producer) {
      throw new Error(`top story missing for slug: ${spec.slug}`);
    }
    const makerName = spec.makerName ?? producer.name;
    const readName = spec.readName ?? producer.name;
    const titlePhrases = story.hero.titlePhrases;
    if (titlePhrases && titlePhrases.join("") !== story.hero.title) {
      throw new Error(`titlePhrases mismatch for slug: ${spec.slug}`);
    }
    return {
      slug: story.place,
      href: producerPath({ slug: story.place }),
      makerName,
      title: story.hero.title,
      titlePhrases,
      readLabel: `${readName}の話を読む`,
      image: story.heroImage,
    };
  });

  const others: TopStoryLink[] = TOP_OTHER_STORIES.map((spec) => {
    const story = STORY_PAGES_BY_SLUG[spec.slug];
    const producer = getProducer(spec.slug);
    if (!story || !producer) {
      throw new Error(`top story link missing for slug: ${spec.slug}`);
    }
    return {
      slug: story.place,
      href: producerPath({ slug: story.place }),
      name: spec.useShortPlace ? story.shortPlace : producer.name,
    };
  });

  return { featured, others };
}

export type { MakerStoryData, StoryBlock, StoryOgImage, StorySectionBand } from "./types";
