import type { StoryImageSpec } from "@/design-system";
import { producerPath } from "../producers";
import { UMAJI_PHOTOS, UMAJI_STORY } from "./umaji";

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

/**
 * Makers whose /maker/<slug>/ page runs on the story surface (data-surface="story").
 * Adding a new maker here automatically enables cross-link banners and floating pills on its drink pages.
 */
export const PRODUCER_STORIES: Readonly<Record<string, ProducerStoryMeta>> = {
  umaji: {
    slug: UMAJI_STORY.place,
    shortPlace: UMAJI_STORY.shortPlace,
    title: UMAJI_STORY.hero.title,
    heroImage: UMAJI_PHOTOS.valley,
    href: producerPath({ slug: UMAJI_STORY.place }),
  },
};

export function storyForProducer(slug: string): ProducerStoryMeta | null {
  return PRODUCER_STORIES[slug] ?? null;
}
