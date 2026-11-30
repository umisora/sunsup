import frames from "../data/still-frames.json";

const FRAMES = frames as Record<string, { nw?: number; nh?: number }>;

/** Intrinsic size of a catalog still at `/drinks/<slug>.webp`, from data/still-frames.json. */
export function stillDimensions(src: string): { width: number; height: number } | undefined {
  const match = /^\/drinks\/(?:320\/)?([a-z0-9-]+)\.webp$/.exec(src);
  if (!match) {
    return undefined;
  }
  const frame = FRAMES[match[1]];
  if (!frame?.nw || !frame?.nh) {
    return undefined;
  }
  return { width: frame.nw, height: frame.nh };
}
