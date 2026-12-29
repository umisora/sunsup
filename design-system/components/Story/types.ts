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

export type StoryFactSegment = {
  text: string;
  kind: "number" | "unit";
};

export type StoryFactItem = {
  prefix?: string;
  number: string;
  suffix?: string;
  /** Optional mixed number/unit display (e.g. "3万6千トン") when a value contains multiple numeric groups. */
  segments?: readonly StoryFactSegment[];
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
  /** True when the cited URL is also a direct shop page (requires rel="sponsored"). */
  shop?: boolean;
};

export type StoryPhotoCreditItem = {
  subject: string;
  creditText: string;
  commonsUrl: string;
  licenseName: string;
  licenseUrl: string;
  note?: string;
};
