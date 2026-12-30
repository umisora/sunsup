import type { SeasonalMotionKind } from "@/lib/seasonal-cards";

export type MotionSvgKind =
  | "gold"
  | "goldLight"
  | "delicateFlake"
  | "flake"
  | "plum"
  | "plumLight"
  | "plumFlower"
  | "sakura"
  | "sakuraLight"
  | "blossom"
  | "leaf"
  | "leafLight"
  | "movingCloud"
  | "dragonfly"
  | "fwGold"
  | "fwPink"
  | "fwBlue"
  | "redMaple"
  | "orangeMaple"
  | "goldMaple"
  | "star"
  | "goldStar";

export type MotionItemVisual =
  | { type: "svg"; kind: MotionSvgKind }
  | { type: "gradient"; background: string }
  | { type: "image"; src: string };

export type MotionItemSpec = {
  id: string;
  visual: MotionItemVisual;
  /** Horizontal center position as % of card width. */
  x: number;
  /** Vertical center position as % of card height. */
  y: number;
  /** Element width in cqw (% of card width). */
  w: number;
  /** Element height in cqw (% of card width). */
  h: number;
  keyframes: Keyframe[];
  duration: number;
  /** Fractional cycle offset in [0, 1). */
  phase: number;
  topPivot?: boolean;
  filter?: string;
  mixBlendMode?: "screen";
  /** Keep visible statically (without animation) when prefers-reduced-motion or before decode. */
  staticOnReducedMotion?: boolean;
};

const DROP_SHADOW = "drop-shadow(0 1px 1px rgba(50, 35, 20, 0.18))";
const FLAKE_SHADOW = "drop-shadow(0 0 1.5px rgba(155, 180, 208, 0.35))";

function fmt(value: number): string {
  return value.toFixed(2);
}

/**
 * Build a transform string using element-relative percentages for translate3d,
 * matching the 4:5 card aspect ratio (1 cqh = 1.25 cqw) so WAAPI scales smoothly
 * across every card width and browser without needing cqw/cqh inside keyframes.
 */
function frameTransform(
  w: number,
  h: number,
  dxCqw: number,
  dyCqh: number,
  rotDeg = 0,
  sx = 1,
  sy = sx,
): string {
  const tx = (dxCqw / w) * 100;
  const ty = (dyCqh / h) * 100 * 1.25;
  return `translate3d(${fmt(tx)}%,${fmt(ty)}%,0) rotate(${fmt(rotDeg)}deg) scale(${fmt(sx)},${fmt(sy)})`;
}

function keyframe(
  w: number,
  h: number,
  offset: number,
  opacity: number,
  dx = 0,
  dy = 0,
  rot = 0,
  sx = 1,
  sy = sx,
  easing = "linear",
): Keyframe {
  return {
    offset,
    opacity,
    transform: frameTransform(w, h, dx, dy, rot, sx, sy),
    easing,
  };
}

function pulseKeyframes(
  w: number,
  h: number,
  peak = 1,
  low = 0,
  dx = 0,
  dy = 0,
  fromScale = 0.65,
  toScale = 1.1,
  rot = 0,
): Keyframe[] {
  return [
    keyframe(w, h, 0, low, -dx / 2, -dy / 2, -rot, fromScale, fromScale, "ease-in-out"),
    keyframe(w, h, 0.5, peak, dx / 2, dy / 2, rot, toScale, toScale, "ease-in-out"),
    keyframe(w, h, 1, low, -dx / 2, -dy / 2, -rot, fromScale, fromScale),
  ];
}

function burstKeyframes(w: number, h: number, peak = 1): Keyframe[] {
  return [
    keyframe(w, h, 0, 0, 0, 0, 0, 0.08, 0.08, "cubic-bezier(.12,.75,.3,1)"),
    keyframe(w, h, 0.018, peak, 0, 0, 0, 0.22, 0.22, "cubic-bezier(.12,.75,.3,1)"),
    keyframe(w, h, 0.1, peak, 0, 0.15, 0, 0.88, 0.88, "ease-out"),
    keyframe(w, h, 0.17, peak * 0.92, 0, 0.5, 3, 1, 1, "ease-in-out"),
    keyframe(w, h, 0.27, 0, 0, 2.8, 5, 1.08, 1.08),
    keyframe(w, h, 1, 0, 0, 0, 0, 0.08, 0.08),
  ];
}

function reflectionKeyframes(w: number, h: number, peak: number, spread = 1): Keyframe[] {
  return [
    keyframe(w, h, 0, 0, 0, 0, 0, 0.65, 1),
    keyframe(w, h, 0.025, peak * 0.7, -0.6, 0, 0, 0.8, 1, "ease-out"),
    keyframe(w, h, 0.07, peak, 0.8, 0, 0, 1.05, 1),
    keyframe(w, h, 0.11, peak * 0.65, -0.5, 0, 0, 0.9, 1),
    keyframe(w, h, 0.15, peak * 0.9, 1.1, 0, 0, 1.15, 1),
    keyframe(w, h, 0.2, peak * 0.5, -0.3, 0, 0, 0.95, 1),
    keyframe(w, h, 0.29, 0, 0.7, 0.4, 0, 1.1 * spread, 1),
    keyframe(w, h, 1, 0, 0, 0, 0, 0.65, 1),
  ];
}

function lanternGlowKeyframes(w: number, h: number, dir: number): Keyframe[] {
  const values = [0.12, 0.95, 0.48, 1, 0.3, 0.85, 0.2, 0.75, 0.12];
  return values.map((v, i) => {
    const t = i / (values.length - 1);
    const dx = 3 * dir * Math.sin(t * Math.PI) ** 2;
    const scale = 0.72 + v * 0.43;
    return keyframe(w, h, t, v, dx, 0, 0, scale, scale, "ease-in-out");
  });
}

function glowGradient(rgb: string, alpha = 0.8): string {
  return `radial-gradient(ellipse at center, rgba(${rgb}, ${alpha}) 0%, rgba(${rgb}, ${(alpha * 0.45).toFixed(3)}) 35%, transparent 70%)`;
}

function streakGradient(rgb: string): string {
  return `radial-gradient(ellipse at center, rgba(${rgb}, 0.95) 0%, rgba(${rgb}, 0.5) 35%, transparent 72%)`;
}

const SOFT_SNOW_GRADIENT =
  "radial-gradient(circle, rgba(255, 255, 255, 0.95) 0%, rgba(244, 249, 255, 0.65) 42%, rgba(215, 230, 245, 0.18) 70%, transparent 100%)";

const BOKEH_SNOW_NEAR =
  "radial-gradient(circle, rgba(255, 255, 255, 0.90) 0%, rgba(246, 250, 255, 0.58) 44%, rgba(226, 237, 249, 0.16) 72%, transparent 100%)";

const BOKEH_SNOW_MID =
  "radial-gradient(circle, rgba(255, 255, 255, 0.95) 0%, rgba(242, 248, 255, 0.62) 45%, rgba(212, 226, 242, 0.18) 72%, transparent 100%)";

const BOKEH_SNOW_FAR =
  "radial-gradient(circle, rgba(255, 255, 255, 0.88) 0%, rgba(238, 246, 254, 0.46) 50%, transparent 100%)";

const CRISP_SNOW_GRAIN =
  "radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(250, 253, 255, 0.88) 48%, rgba(210, 226, 244, 0.28) 74%, transparent 100%)";

const PARTICLE_XS = [16, 84, 26, 74, 13, 87, 22, 78, 32, 68, 18, 82, 28, 72, 42, 58, 14, 86, 24, 76];

type FallingParticleOptions = {
  size: number;
  sway?: number;
  drift?: number;
  spin?: number;
  flutter?: number;
  duration?: number;
  dropShadow?: boolean;
};

type FallingKind = MotionSvgKind | "softSnow";

function addFallingParticles(
  items: MotionItemSpec[],
  prefix: string,
  kinds: readonly FallingKind[],
  count: number,
  opt: FallingParticleOptions,
): void {
  const depths = Array.from({ length: count }, (_, i) => (i % 5 === 0 ? 0 : i % 5 === 4 ? 2 : 1));
  const order = Array.from({ length: count }, (_, i) => i).sort((a, b) => depths[a] - depths[b] || a - b);

  for (const i of order) {
    const depth = depths[i] ?? 1;
    const mult = depth === 0 ? 2.0 : depth === 1 ? 2.35 + (i % 3) * 0.15 : 2.8;
    const size = opt.size * mult;
    const peak = depth === 0 ? 0.72 : depth === 1 ? 0.96 : 0.98;
    const x = PARTICLE_XS[i % PARTICLE_XS.length] ?? 50;
    const dir = i % 3 === 0 ? -1 : 1;
    const sway = opt.sway ?? 6;
    const drift = opt.drift ?? 5;
    const spin = (i % 2 ? 1 : -1) * (opt.spin ?? 150) * (depth === 0 ? 0.7 : 1);
    const startAngle = (i * 71) % 180;

    const keyframes: Keyframe[] = [];
    for (let j = 0; j <= 12; j += 1) {
      const t = j / 12;
      const wave = t * Math.PI * 2 + i * 1.7;
      const rawDx = dir * drift * 0.65 * (t - 0.5) + sway * 0.72 * Math.sin(wave);
      const dx = Math.max(size * 0.38 - x, Math.min(100 - size * 0.38 - x, rawDx));
      const dy = -10 + 120 * t;
      const angle = startAngle + spin * t + 22 * Math.sin(wave);
      const flutter =
        opt.flutter === undefined ? 1 : 1 - (1 - opt.flutter) * (0.5 - 0.5 * Math.cos(t * Math.PI * 4 + i));
      const opacity = j === 0 || j === 12 ? 0 : peak;
      keyframes.push(keyframe(size, size, t, opacity, dx, dy, angle, flutter, 1));
    }

    const baseDuration = opt.duration ?? 4500;
    const duration = Math.round(
      (baseDuration * (depth === 0 ? 1.18 : depth === 2 ? 0.85 : 1) * (1 + ((i % 3) - 1) * 0.06)) / 10,
    ) * 10;

    const side = i % 2;
    const rank = Math.floor(i / 2);
    const perSide = Math.ceil((count - side) / 2);
    const phase = (rank / perSide + (side * 0.5) / perSide + 0.11 + (i % 3) * 0.013) % 1;
    const kind = kinds[i % kinds.length] ?? "softSnow";

    const visual: MotionItemVisual =
      kind === "softSnow" ? { type: "gradient", background: SOFT_SNOW_GRADIENT } : { type: "svg", kind };

    let filter: string | undefined;
    if (depth === 0) {
      filter = "blur(0.65px)";
    } else if (opt.dropShadow && kind !== "softSnow") {
      filter = DROP_SHADOW;
    }

    items.push({
      id: `${prefix}-${i}`,
      visual,
      x,
      y: 0,
      w: size,
      h: size,
      keyframes,
      duration,
      phase,
      filter,
    });
  }
}

/**
 * Photo-like falling snow for 1-snow-photo.webp:
 * soft out-of-focus bokeh discs of varied size/blur with slight transparency,
 * plus a few small crisp flakes drifting with gentle sway (no flat outlined balls).
 */
function buildPhotoSnow(): MotionItemSpec[] {
  const items: MotionItemSpec[] = [];
  const xs = [10, 88, 22, 76, 15, 83, 30, 69, 7, 92, 26, 73, 18, 81, 37, 63, 12, 86, 20, 79, 33, 66, 9, 90];
  type SnowPlane = "farBokeh" | "midBokeh" | "nearBokeh" | "crispGrain" | "crispFlake";
  const planes: SnowPlane[] = [
    "farBokeh",
    "midBokeh",
    "nearBokeh",
    "crispFlake",
    "midBokeh",
    "farBokeh",
    "crispGrain",
    "nearBokeh",
    "midBokeh",
    "farBokeh",
    "crispFlake",
    "midBokeh",
    "nearBokeh",
    "crispGrain",
    "farBokeh",
    "midBokeh",
    "crispFlake",
    "midBokeh",
    "farBokeh",
    "nearBokeh",
    "crispGrain",
    "midBokeh",
    "crispFlake",
    "midBokeh",
  ];

  // Order back-to-front so soft near-lens bokeh naturally overlaps distant particles.
  const zRank: Record<SnowPlane, number> = {
    farBokeh: 0,
    midBokeh: 1,
    crispGrain: 2,
    crispFlake: 2,
    nearBokeh: 3,
  };
  const order = planes.map((_, i) => i).sort((a, b) => zRank[planes[a]] - zRank[planes[b]] || a - b);

  for (const i of order) {
    const plane = planes[i];
    const x = xs[i % xs.length] ?? 50;
    const dir = i % 3 === 0 ? -1 : 1;

    let size: number;
    let peak: number;
    let blur: string;
    let durationBase: number;
    let spin: number;
    let visual: MotionItemVisual;

    switch (plane) {
      case "farBokeh":
        size = 4.0 + (i % 3) * 0.6;
        peak = 0.54 + (i % 2) * 0.08;
        blur = "1.1px";
        durationBase = 5200;
        spin = 0;
        visual = { type: "gradient", background: BOKEH_SNOW_FAR };
        break;
      case "midBokeh":
        size = 6.0 + (i % 3) * 1.1;
        peak = 0.72 + (i % 3) * 0.06;
        blur = i % 2 === 0 ? "1.5px" : "2.0px";
        durationBase = 4300;
        spin = 0;
        visual = { type: "gradient", background: BOKEH_SNOW_MID };
        break;
      case "nearBokeh":
        size = 9.6 + (i % 3) * 1.4;
        peak = 0.54 + (i % 2) * 0.08;
        blur = i % 2 === 0 ? "2.6px" : "3.2px";
        durationBase = 3600;
        spin = 0;
        visual = { type: "gradient", background: BOKEH_SNOW_NEAR };
        break;
      case "crispGrain":
        size = 3.2 + (i % 2) * 0.6;
        peak = 0.9;
        blur = "0.2px";
        durationBase = 4100;
        spin = 0;
        visual = { type: "gradient", background: CRISP_SNOW_GRAIN };
        break;
      case "crispFlake":
        size = 4.0 + (i % 2) * 0.7;
        peak = 0.88;
        blur = FLAKE_SHADOW;
        durationBase = 4300;
        spin = (i % 2 ? 1 : -1) * 55;
        visual = { type: "svg", kind: "delicateFlake" };
        break;
      default: {
        const exhaustive: never = plane;
        throw new Error(`Unhandled snow plane: ${String(exhaustive)}`);
      }
    }

    const sway = 5.2 + (i % 3) * 1.2;
    const drift = 4.2;
    const startAngle = (i * 53) % 180;
    const keyframes: Keyframe[] = [];
    for (let j = 0; j <= 12; j += 1) {
      const t = j / 12;
      const wave = t * Math.PI * 2 + i * 1.618;
      const rawDx = dir * drift * 0.6 * (t - 0.5) + sway * 0.68 * Math.sin(wave);
      const dx = Math.max(size * 0.4 - x, Math.min(100 - size * 0.4 - x, rawDx));
      const dy = -10 + 120 * t;
      const angle = spin === 0 ? 0 : startAngle + spin * t + 10 * Math.sin(wave);
      const opacity = j === 0 || j === 12 ? 0 : j === 1 || j === 11 ? peak * 0.72 : peak;
      keyframes.push(keyframe(size, size, t, opacity, dx, dy, angle, 1, 1));
    }

    const duration = Math.round((durationBase * (1 + ((i % 3) - 1) * 0.06)) / 10) * 10;
    const side = i % 2;
    const rank = Math.floor(i / 2);
    const perSide = Math.ceil((planes.length - side) / 2);
    const phase = (rank / perSide + (side * 0.5) / perSide + 0.07 + (i % 3) * 0.017) % 1;

    items.push({
      id: `snow-${i}`,
      visual,
      x,
      y: 0,
      w: size,
      h: size,
      keyframes,
      duration,
      phase,
      filter: blur.startsWith("drop-shadow") ? blur : `blur(${blur})`,
    });
  }

  return items;
}

/**
 * Photo-like sunlit water glitter for 5d-beach-photo.webp:
 * tiny soft horizontally-stretched specular highlights twinkling across the sea band
 * (y = 30.5%..45.8%), with zero star shapes.
 */
function buildPhotoBeach(): MotionItemSpec[] {
  const items: MotionItemSpec[] = [];

  // 26 tiny soft horizontally-stretched sun glints twinkling along the turquoise sea band.
  const glints: readonly [number, number, number, number][] = [
    [6, 31.4, 6.2, 1.8],
    [14, 32.8, 7.6, 2.0],
    [23, 31.2, 5.4, 1.6],
    [32, 33.4, 6.8, 1.9],
    [8, 35.6, 8.2, 2.1],
    [18, 36.4, 5.8, 1.7],
    [28, 35.2, 7.2, 2.0],
    [5, 39.2, 6.6, 1.9],
    [15, 40.4, 9.0, 2.2],
    [25, 38.8, 5.6, 1.7],
    [34, 41.2, 7.0, 2.0],
    [9, 43.6, 8.4, 2.2],
    [21, 44.8, 6.4, 1.8],
    [66, 31.6, 6.4, 1.8],
    [75, 32.6, 8.0, 2.1],
    [84, 31.2, 5.8, 1.7],
    [93, 33.0, 7.2, 2.0],
    [69, 35.8, 7.4, 2.0],
    [79, 36.8, 9.2, 2.2],
    [89, 35.4, 6.0, 1.7],
    [96, 37.8, 6.8, 1.9],
    [72, 40.2, 8.6, 2.2],
    [83, 41.4, 6.2, 1.8],
    [92, 40.0, 7.6, 2.0],
    [76, 44.2, 8.0, 2.1],
    [88, 44.8, 6.6, 1.9],
  ];

  const glintBg =
    "radial-gradient(ellipse at center, rgba(255, 255, 255, 1) 0% 24%, rgba(255, 254, 242, 0.88) 44%, rgba(224, 250, 255, 0.34) 68%, transparent 100%)";

  glints.forEach(([x, y, w, h], i) => {
    const dx = i % 2 === 0 ? 2.4 : -2.4;
    const peak = 0.9 + (i % 2) * 0.1;
    const keyframes: Keyframe[] = [
      keyframe(w, h, 0, 0.04, -dx * 0.4, 0, 0, 0.5, 0.75, "ease-in-out"),
      keyframe(w, h, 0.18, peak, dx * 0.2, 0, 0, 1.24, 1.08, "ease-in-out"),
      keyframe(w, h, 0.38, 0.14, dx * 0.5, 0, 0, 0.7, 0.85, "ease-in-out"),
      keyframe(w, h, 0.62, peak * 0.92, -dx * 0.1, 0, 0, 1.16, 1.02, "ease-in-out"),
      keyframe(w, h, 0.84, 0.06, -dx * 0.3, 0, 0, 0.58, 0.78, "ease-in-out"),
      keyframe(w, h, 1, 0.04, -dx * 0.4, 0, 0, 0.5, 0.75),
    ];
    items.push({
      id: `beach-glint-${i}`,
      visual: { type: "gradient", background: glintBg },
      x,
      y,
      w,
      h,
      keyframes,
      duration: 1050 + (i % 5) * 190,
      phase: (i * 0.381966) % 1,
      filter: i % 3 === 0 ? "blur(0.25px)" : "blur(0.5px)",
    });
  });

  // 9 soft sunlit ripple bands drifting gently horizontally along the sea surface.
  const ripples: readonly [number, number, number, number][] = [
    [11, 34.4, 19, 2.2],
    [24, 39.6, 22, 2.4],
    [12, 44.6, 20, 2.3],
    [74, 34.6, 21, 2.3],
    [89, 36.2, 18, 2.1],
    [78, 40.8, 23, 2.4],
    [90, 44.6, 19, 2.2],
    [48, 33.4, 18, 2.0],
    [54, 42.2, 20, 2.2],
  ];

  const rippleBg =
    "radial-gradient(ellipse at center, rgba(255, 255, 252, 0.90) 0%, rgba(244, 253, 255, 0.52) 38%, transparent 74%)";

  ripples.forEach(([x, y, w, h], i) => {
    items.push({
      id: `beach-ripple-${i}`,
      visual: { type: "gradient", background: rippleBg },
      x,
      y,
      w,
      h,
      keyframes: pulseKeyframes(w, h, 0.88, 0.06, i % 2 === 0 ? 6.5 : -6.5, 0.4, 0.72, 1.18),
      duration: 1650 + (i % 4) * 210,
      phase: (i * 0.31 + 0.17) % 1,
      filter: "blur(0.7px)",
    });
  });

  return items;
}

function buildMotionItems(kind: SeasonalMotionKind): MotionItemSpec[] {
  const items: MotionItemSpec[] = [];

  switch (kind) {
    case "newyear-e": {
      items.push({
        id: "ny-glow-outer",
        visual: { type: "gradient", background: glowGradient("255, 224, 148", 0.42) },
        x: 19,
        y: 17,
        w: 72,
        h: 72,
        keyframes: pulseKeyframes(72, 72, 0.92, 0.12, 0, 0, 0.78, 1.22),
        duration: 2400,
        phase: 0,
        mixBlendMode: "screen",
      });
      items.push({
        id: "ny-glow-inner",
        visual: { type: "gradient", background: glowGradient("255, 236, 178", 0.48) },
        x: 19,
        y: 17,
        w: 46,
        h: 46,
        keyframes: pulseKeyframes(46, 46, 0.85, 0.14, 0, 0, 0.82, 1.26),
        duration: 2400,
        phase: 0,
        mixBlendMode: "screen",
      });
      addFallingParticles(items, "ny-gold", ["gold", "goldLight"], 14, {
        size: 3.2,
        sway: 6,
        drift: 7,
        spin: 240,
        flutter: 0.3,
        duration: 4200,
        dropShadow: true,
      });
      return items;
    }

    case "winter":
      return buildPhotoSnow();

    case "ume":
      addFallingParticles(items, "ume", ["plum", "plumLight", "plum", "plumFlower"], 12, {
        size: 5.0,
        sway: 7,
        drift: 7,
        spin: 200,
        flutter: 0.4,
        duration: 4300,
        dropShadow: true,
      });
      return items;

    case "sakura":
      addFallingParticles(items, "sakura", ["sakura", "sakuraLight", "sakura", "blossom"], 16, {
        size: 5.7,
        sway: 8,
        drift: 8,
        spin: 210,
        flutter: 0.4,
        duration: 4200,
        dropShadow: true,
      });
      return items;

    case "shinryoku": {
      const patches: readonly [number, number, number, number][] = [
        [12, 18, 48, 42],
        [87, 25, 42, 46],
        [16, 62, 44, 32],
        [84, 68, 40, 34],
      ];
      patches.forEach(([x, y, w, h], i) => {
        items.push({
          id: `green-sun-${i}`,
          visual: { type: "gradient", background: glowGradient("255, 250, 197", 0.48) },
          x,
          y,
          w,
          h,
          keyframes: pulseKeyframes(w, h, 0.85, 0.08, i % 2 ? -10 : 10, 4, 0.72, 1.22),
          duration: 2400 + i * 300,
          phase: (i * 0.29) % 1,
          mixBlendMode: "screen",
        });
      });
      addFallingParticles(items, "green-leaf", ["leaf", "leafLight", "leaf"], 10, {
        size: 5.6,
        sway: 9,
        drift: 6,
        spin: 220,
        flutter: 0.35,
        duration: 4200,
        dropShadow: true,
      });
      return items;
    }

    case "natsuyasumi": {
      const clouds: readonly [number, number, number, number][] = [
        [19, 42, 22, 0.12],
        [9, 42, 22, 0.55],
        [13, 38, 20, 0.82],
      ];
      clouds.forEach(([y, w, h, phase], i) => {
        const keyframes: Keyframe[] = [];
        for (let j = 0; j <= 10; j += 1) {
          const t = j / 10;
          const opacity = j === 0 || j === 10 ? 0 : j === 1 || j === 9 ? 0.7 : 0.92;
          keyframes.push(keyframe(w, h, t, opacity, -30 + 220 * t, Math.sin(t * Math.PI * 2) * 1.2));
        }
        items.push({
          id: `summer-cloud-${i}`,
          visual: { type: "svg", kind: "movingCloud" },
          x: -5,
          y,
          w,
          h,
          keyframes,
          duration: i === 2 ? 7500 : 6500,
          phase,
        });
      });
      items.push({
        id: "summer-shimmer",
        visual: { type: "gradient", background: glowGradient("255, 244, 211", 0.42) },
        x: 15,
        y: 55,
        w: 42,
        h: 22,
        keyframes: pulseKeyframes(42, 22, 0.75, 0.06, 12, 0, 0.8, 1.2),
        duration: 2300,
        phase: 0.25,
        mixBlendMode: "screen",
      });
      const dragonflies: readonly {
        x: number;
        y: number;
        w: number;
        dir: 1 | -1;
        duration: number;
        phase: number;
      }[] = [
        { x: 13, y: 18, w: 30, dir: 1, duration: 8200, phase: 0.06 },
        { x: 87, y: 15, w: 28, dir: -1, duration: 7600, phase: 0.38 },
        { x: 14, y: 32, w: 24, dir: 1, duration: 9000, phase: 0.71 },
      ];
      dragonflies.forEach((fly, i) => {
        const h = fly.w * 0.5;
        const hover = fly.dir * 0.7;
        const dart = fly.dir * 7.2;
        const face = fly.dir > 0 ? -6 : 6;
        const sx = fly.dir;
        const keyframes: Keyframe[] = [
          keyframe(fly.w, h, 0, 0.94, 0, 0, face, sx, 1, "ease-in-out"),
          keyframe(fly.w, h, 0.1, 0.96, hover, -1.1, face - fly.dir * 2, sx, 1, "ease-in-out"),
          keyframe(fly.w, h, 0.22, 0.95, hover * 0.3, 0.35, face, sx, 1, "ease-in-out"),
          keyframe(fly.w, h, 0.28, 0.97, dart, -2.2, face + fly.dir * 8, sx * 1.02, 1.02, "cubic-bezier(.2,.8,.2,1)"),
          keyframe(fly.w, h, 0.36, 0.96, dart + hover, -1.4, face + fly.dir * 3, sx, 1, "ease-in-out"),
          keyframe(fly.w, h, 0.5, 0.94, dart + hover * 0.4, -0.4, face, sx, 1, "ease-in-out"),
          keyframe(fly.w, h, 0.58, 0.96, dart * 0.35, 0.8, face - fly.dir * 4, sx, 1, "cubic-bezier(.2,.8,.2,1)"),
          keyframe(fly.w, h, 0.66, 0.95, hover * 0.2, 0.2, face, sx, 1, "ease-in-out"),
          keyframe(fly.w, h, 0.8, 0.96, -hover, -0.9, face + fly.dir * 2, sx, 1, "ease-in-out"),
          keyframe(fly.w, h, 1, 0.94, 0, 0, face, sx, 1),
        ];
        items.push({
          id: `summer-dragonfly-${i}`,
          visual: { type: "svg", kind: "dragonfly" },
          x: fly.x,
          y: fly.y,
          w: fly.w,
          h,
          keyframes,
          duration: fly.duration,
          phase: fly.phase,
          filter: "drop-shadow(0 0.7px 0.9px rgba(42, 28, 16, 0.28))",
        });
      });
      return items;
    }

    case "hanabi": {
      const bursts: readonly { kind: MotionSvgKind; rgb: string; x: number; y: number; s: number }[] = [
        { kind: "fwGold", rgb: "255, 211, 115", x: 20, y: 15, s: 39 },
        { kind: "fwPink", rgb: "255, 145, 177", x: 80, y: 16, s: 39 },
        { kind: "fwBlue", rgb: "145, 220, 255", x: 23, y: 23, s: 35 },
        { kind: "fwGold", rgb: "255, 190, 115", x: 77, y: 23, s: 36 },
      ];
      bursts.forEach((fw, i) => {
        const phase = (1 - i * 0.25 + 0.055) % 1;
        const duration = 5600;
        const haloSize = fw.s * 1.35;
        items.push({
          id: `fw-halo-${i}`,
          visual: { type: "gradient", background: glowGradient(fw.rgb, 0.65) },
          x: fw.x,
          y: fw.y,
          w: haloSize,
          h: haloSize,
          keyframes: burstKeyframes(haloSize, haloSize, 0.75),
          duration,
          phase,
        });
        items.push({
          id: `fw-burst-${i}`,
          visual: { type: "svg", kind: fw.kind },
          x: fw.x,
          y: fw.y,
          w: fw.s,
          h: fw.s,
          keyframes: burstKeyframes(fw.s, fw.s, 1),
          duration,
          phase,
        });
        items.push({
          id: `fw-ref-glow-${i}`,
          visual: { type: "gradient", background: glowGradient(fw.rgb, 0.95) },
          x: fw.x,
          y: 47,
          w: 39,
          h: 25,
          keyframes: reflectionKeyframes(39, 25, 0.85),
          duration,
          phase,
        });
        const widths = [25, 17, 30, 20, 14];
        widths.forEach((baseW, j) => {
          const w = baseW * (1 + (i % 2) * 0.08);
          items.push({
            id: `fw-ref-${i}-${j}`,
            visual: {
              type: "gradient",
              background: `radial-gradient(ellipse at center, rgba(${fw.rgb}, 1) 0%, rgba(${fw.rgb}, 0.85) 35%, transparent 72%)`,
            },
            x: fw.x + (j % 2 ? 2.5 : -2),
            y: 39 + j * 4,
            w,
            h: 2.5,
            keyframes: reflectionKeyframes(w, 2.5, 0.98),
            duration,
            phase,
          });
        });
      });
      const ripples: readonly [number, number][] = [
        [9, 39],
        [30, 43],
        [10, 48],
        [29, 54],
        [70, 39],
        [92, 43],
        [70, 48],
        [90, 54],
      ];
      ripples.forEach(([x, y], i) => {
        items.push({
          id: `fw-water-${i}`,
          visual: { type: "gradient", background: streakGradient("170, 195, 225") },
          x,
          y,
          w: 13,
          h: 1.6,
          keyframes: pulseKeyframes(13, 1.6, 0.65, 0.08, i % 2 ? 4 : -4, 0.5, 0.7, 1.25),
          duration: 1800 + (i % 3) * 250,
          phase: (i * 0.37) % 1,
        });
      });
      return items;
    }

    case "matsuri": {
      const lanterns: readonly [number, "red" | "red2" | "white", number][] = [
        [7, "red", 14],
        [22, "white", 14.5],
        [36.5, "red2", 13.5],
        [50, "white", 14],
        [64, "red", 13.5],
        [78.5, "white", 14.5],
        [93, "red", 14],
      ];
      const placed = lanterns.map(([x, type, w], i) => {
        const h = w * 1.5;
        const cord = 1 + 3.2 * Math.sin((Math.PI * x) / 100);
        return { x, type, w, h, y: cord + h / 1.25 / 2, i };
      });
      const glowBg =
        "radial-gradient(ellipse at center, rgba(255, 190, 95, 1) 0%, rgba(255, 165, 75, 0.72) 30%, rgba(255, 145, 60, 0.25) 52%, transparent 70%)";

      placed.forEach(({ x, y, i }) => {
        items.push({
          id: `matsuri-glow-${i}`,
          visual: { type: "gradient", background: glowBg },
          x,
          y: y + 2,
          w: 43,
          h: 40,
          keyframes: lanternGlowKeyframes(43, 40, i % 2 ? -1 : 1),
          duration: 1400 + (i % 3) * 200,
          phase: (i * 0.173) % 1,
          mixBlendMode: "screen",
        });
      });

      placed.forEach(({ x, type, w, h, y, i }) => {
        const angle = (i % 2 ? -1 : 1) * (11 + (i % 3) * 2);
        items.push({
          id: `matsuri-lantern-${i}`,
          visual: { type: "image", src: `/drinks/season/summer/festival-${type}.webp` },
          x,
          y,
          w,
          h,
          keyframes: [
            keyframe(w, h, 0, 1, 0, 0, -angle, 1, 1, "ease-in-out"),
            keyframe(w, h, 0.5, 1, 0, 0, angle, 1, 1, "ease-in-out"),
            keyframe(w, h, 1, 1, 0, 0, -angle, 1, 1),
          ],
          duration: 1800 + (i % 3) * 200,
          phase: (i * 0.11) % 1,
          topPivot: true,
          staticOnReducedMotion: true,
        });
      });

      const sparks: readonly [number, number][] = [
        [9, 43],
        [20, 53],
        [13, 66],
        [27, 72],
        [78, 43],
        [91, 51],
        [82, 65],
        [92, 75],
      ];
      const sparkBg =
        "radial-gradient(circle, rgba(255, 247, 207, 1) 0 15%, rgba(255, 202, 112, 0.9) 28%, rgba(255, 180, 80, 0.25) 45%, transparent 70%)";
      sparks.forEach(([x, y], i) => {
        items.push({
          id: `matsuri-spark-${i}`,
          visual: { type: "gradient", background: sparkBg },
          x,
          y,
          w: 5.5,
          h: 5.5,
          keyframes: [
            keyframe(5.5, 5.5, 0, 0, 0, 4, 0, 0.6),
            keyframe(5.5, 5.5, 0.2, 0.95, 2, 0, 0, 1),
            keyframe(5.5, 5.5, 0.45, 0.65, -2, -5, 0, 0.8),
            keyframe(5.5, 5.5, 0.7, 1, 3, -10, 0, 1.1),
            keyframe(5.5, 5.5, 1, 0, 0, -16, 0, 0.6),
          ],
          duration: 2800 + (i % 3) * 300,
          phase: (i * 0.382) % 1,
        });
      });
      return items;
    }

    case "beach":
      return buildPhotoBeach();

    case "koyo":
      addFallingParticles(items, "koyo", ["redMaple", "orangeMaple", "goldMaple", "redMaple"], 14, {
        size: 6.0,
        sway: 8,
        drift: 7,
        spin: 220,
        flutter: 0.4,
        duration: 4300,
        dropShadow: true,
      });
      return items;

    case "otera":
      addFallingParticles(items, "otera", ["goldMaple", "redMaple", "orangeMaple"], 12, {
        size: 5.9,
        sway: 9,
        drift: -7,
        spin: -200,
        flutter: 0.4,
        duration: 4600,
        dropShadow: true,
      });
      return items;

    case "christmas": {
      const stars: readonly [number, number][] = [
        [10, 16],
        [23, 23],
        [40, 5],
        [57, 12],
        [73, 6],
        [91, 15],
        [85, 29],
        [95, 40],
        [78, 43],
        [17, 40],
        [87, 57],
        [94, 70],
        [18, 58],
        [43, 80],
        [70, 86],
        [92, 87],
      ];
      const sizes = [10, 8, 12, 9];
      stars.forEach(([x, y], i) => {
        const s = sizes[i % sizes.length] ?? 10;
        items.push({
          id: `xmas-star-${i}`,
          visual: { type: "svg", kind: y > 55 ? "goldStar" : "star" },
          x,
          y,
          w: s,
          h: s,
          keyframes: pulseKeyframes(s, s, 1, 0.08, 0, 0, 0.35, 1.18, 25),
          duration: 1400 + (i % 4) * 200,
          phase: (i * 0.382) % 1,
        });
      });
      addFallingParticles(items, "xmas-snow", ["flake", "softSnow", "flake"], 12, {
        size: 3.7,
        sway: 5,
        drift: 5,
        spin: 100,
        duration: 4200,
      });
      return items;
    }

    default: {
      const exhaustive: never = kind;
      throw new Error(`Unhandled seasonal motion kind: ${String(exhaustive)}`);
    }
  }
}

const SPEC_CACHE = new Map<SeasonalMotionKind, readonly MotionItemSpec[]>();

export function getSeasonalMotionSpec(kind: SeasonalMotionKind): readonly MotionItemSpec[] {
  const cached = SPEC_CACHE.get(kind);
  if (cached) {
    return cached;
  }
  const built = buildMotionItems(kind);
  SPEC_CACHE.set(kind, built);
  return built;
}
