export type StoryBandTone = "paper" | "tint" | "deep";

export type StoryImageCredit = {
  /** Exact photographer / credit label recorded in photo-credits.md. */
  creditText: string;
  commonsUrl: string;
  licenseName: string;
  licenseUrl: string;
  /** Optional note (e.g. for general yuzu photos not taken in Umaji). */
  note?: string;
};

export type StoryImageSpec = {
  /** Path without `-{width}.webp`, e.g. `/images/umaji/01-umaji-village-valley`. */
  basePath: string;
  widths: readonly number[];
  /** Intrinsic width of the largest WebP asset. */
  width: number;
  /** Intrinsic height of the largest WebP asset. */
  height: number;
  alt: string;
  caption: string;
  /** Optional CSS object-position value for framing crops. */
  position?: string;
  /** Optional lightweight WebP thumbnail URL (e.g. 160w) for small circular avatars. */
  thumbSrc?: string;
  credit: StoryImageCredit;
};

export type StoryFactItem = {
  prefix?: string;
  number: string;
  suffix?: string;
  description: string;
};

export type SeasonItem = {
  period: string;
  title: string;
  description: string;
  highlight?: boolean;
};

export type StorySourceItem = {
  label: string;
  href: string;
};

export type StoryPhotoCreditItem = {
  subject: string;
  creditText: string;
  commonsUrl: string;
  licenseName: string;
  licenseUrl: string;
  note?: string;
};
