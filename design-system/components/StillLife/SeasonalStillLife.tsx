"use client";

import { useEffect, useId, useRef, useState, type ReactElement } from "react";
import {
  drinkCutoutSrcSet,
  drinkCutoutUrl,
  type DrinkCutoutInfo,
  type SeasonalVariant,
} from "@/lib/seasonal-cards";
import { cx } from "../../cx";
import {
  getSeasonalMotionSpec,
  type MotionItemSpec,
  type MotionSvgKind,
} from "./seasonalMotionSpec";
import styles from "./StillLife.module.css";

type SeasonalStillLifeProps = {
  slug: string;
  alt: string;
  sizes: string;
  variant: SeasonalVariant;
  cutout: DrinkCutoutInfo;
};

const FLAKE_PATH =
  "M20 3v34M5.3 11.5l29.4 17M5.3 28.5l29.4-17M14 5l6 6 6-6M14 35l6-6 6 6M4 17l8-2-3-8M36 23l-8 2 3 8M5 25l7 0-2 8M35 15l-7 0 2-8";

const BURST_RAYS = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const c = Math.cos(angle);
  const n = Math.sin(angle);
  const r = i % 2 ? 15.5 : 18.5;
  const pt = (rr: number, dy = 0) => `${(20 + c * rr).toFixed(2)} ${(20 + n * rr + dy).toFixed(2)}`;
  return {
    i,
    trail: `M${pt(5)} Q${pt(12, 0.1)} ${pt(r - 1.6, 0.3)}`,
    ray: `M${pt(7)} L${pt(r - 1.4, 0.3)}`,
    tipX: Number((20 + c * r).toFixed(2)),
    tipY: Number((20 + n * r + 0.4).toFixed(2)),
    midX: i % 2 === 0 ? Number((20 + c * 10).toFixed(2)) : null,
    midY: i % 2 === 0 ? Number((20 + n * 10).toFixed(2)) : null,
  };
});

function FireworkBurstSvg({
  color,
  inner,
  gradId,
}: {
  color: string;
  inner: string;
  gradId: string;
}): ReactElement {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <radialGradient id={gradId}>
          <stop offset="0" stopColor={color} stopOpacity="0.28" />
          <stop offset="0.65" stopColor={color} stopOpacity="0.1" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="20" fill={`url(#${gradId})`} />
      {BURST_RAYS.map((ray) => (
        <g key={ray.i}>
          <path d={ray.trail} stroke={color} strokeWidth="1.8" strokeLinecap="round" opacity="0.22" fill="none" />
          <path d={ray.ray} stroke={color} strokeWidth="0.75" strokeLinecap="round" opacity="0.95" fill="none" />
          <circle cx={ray.tipX} cy={ray.tipY} r="1.05" fill={inner} />
          {ray.midX !== null && ray.midY !== null ? <circle cx={ray.midX} cy={ray.midY} r="0.65" fill={inner} /> : null}
        </g>
      ))}
      <circle cx="20" cy="20" r="1.5" fill={inner} />
    </svg>
  );
}

function MapleSvg({ color }: { color: string }): ReactElement {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M20 2l3.5 7 5-2-1.4 7 8-2-3 5.4 5 2.2-9 5.2 1.5 4.4-8-3.3-.5 3.8-1.1 0-.5-3.8-8 3.3 1.5-4.4-9-5.2 5-2.2-3-5.4 8 2-1.4-7 5 2z"
        fill={color}
      />
      <path
        d="M20 8v29M20 23l-9-5m9 5 9-5"
        fill="none"
        stroke="rgba(75,35,20,0.45)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LeafSvg({ color }: { color: string }): ReactElement {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 3C34 10 34 26 20 35 7 26 6 11 20 3Z" fill={color} />
      <path d="M20 7v31M20 20l-6-5m6 10 6-6" fill="none" stroke="rgba(240,250,210,0.65)" strokeWidth="1.2" />
    </svg>
  );
}

function DragonflySvg(): ReactElement {
  return (
    <svg viewBox="0 0 80 40" aria-hidden="true" className={styles.dragonfly}>
      <g className={styles.dragonflyHind}>
        <path
          className={styles.dragonflyWing}
          d="M47.2 18.4C40.4 12.2 28.6 6.4 16.8 5.6 11.2 5.2 8.4 8.4 11.6 11.6 16.8 16.6 32.4 19.2 47.2 19.6Z"
        />
        <path
          className={styles.dragonflyWing}
          d="M47.2 21.6C40.4 27.8 28.6 33.6 16.8 34.4 11.2 34.8 8.4 31.6 11.6 28.4 16.8 23.4 32.4 20.8 47.2 20.4Z"
        />
        <path className={styles.dragonflyVein} d="M45.6 18.8C36.8 14.2 26.4 9.4 16.2 8.2" />
        <path className={styles.dragonflyVein} d="M45.6 21.2C36.8 25.8 26.4 30.6 16.2 31.8" />
      </g>
      <g className={styles.dragonflyFront}>
        <path
          className={styles.dragonflyWing}
          d="M51.4 18.2C46.2 10.4 36.8 3.2 24.6 2.4 18.4 2 15.2 5.6 18.8 9.2 25.2 15.4 38.6 18.6 51.4 19.2Z"
        />
        <path
          className={styles.dragonflyWing}
          d="M51.4 21.8C46.2 29.6 36.8 36.8 24.6 37.6 18.4 38 15.2 34.4 18.8 30.8 25.2 24.6 38.6 21.4 51.4 20.8Z"
        />
        <path className={styles.dragonflyVein} d="M49.8 18.6C41.6 12.4 32.2 6.6 22.4 5.4" />
        <path className={styles.dragonflyVein} d="M49.8 21.4C41.6 27.6 32.2 33.4 22.4 34.6" />
        <path className={styles.dragonflyShimmer} d="M28.4 6.2C24.8 6.6 22.6 8.8 24.2 10.6 27.6 9.2 31.4 8.2 35.2 8.4 33.2 7.2 30.8 6.4 28.4 6.2Z" />
        <path className={styles.dragonflyShimmer} d="M28.4 33.8C24.8 33.4 22.6 31.2 24.2 29.4 27.6 30.8 31.4 31.8 35.2 31.6 33.2 32.8 30.8 33.6 28.4 33.8Z" />
      </g>
      <path
        d="M49.2 18.15C40.6 17.55 28.4 17.85 12.4 19.55 11.2 19.7 11.2 20.3 12.4 20.45 28.4 22.15 40.6 22.45 49.2 21.85Z"
        fill="#3a2416"
      />
      <path
        d="M48.4 18.7C40.2 18.25 29.2 18.5 14.6 19.85 29.2 20.15 40.2 20.35 48.4 20.05Z"
        fill="#c4843a"
      />
      <path d="M42.6 18.35v3.3M36.4 18.45v3.15M30.2 18.6v2.95M24.2 18.85v2.55M18.6 19.15v2.15" stroke="#2a180e" strokeWidth="0.55" />
      <ellipse cx="52.4" cy="20" rx="4.6" ry="3.15" fill="#4a2c18" />
      <ellipse cx="52.6" cy="19.35" rx="3.3" ry="1.35" fill="#b56a2c" opacity="0.85" />
      <ellipse cx="59.4" cy="20" rx="3.35" ry="2.85" fill="#2c1a10" />
      <circle cx="60.7" cy="17.85" r="1.55" fill="#1a100a" />
      <circle cx="60.7" cy="22.15" r="1.55" fill="#1a100a" />
      <circle cx="61.15" cy="17.55" r="0.45" fill="#d7c4a4" opacity="0.7" />
      <circle cx="61.15" cy="21.85" r="0.45" fill="#d7c4a4" opacity="0.7" />
    </svg>
  );
}

function MotionSvg({ kind, idPrefix }: { kind: MotionSvgKind; idPrefix: string }): ReactElement {
  switch (kind) {
    case "gold":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M9 8L29 4 35 19 30 34 12 36 5 21Z" fill="#c9952e" stroke="#9c6b19" strokeWidth="1" />
          <path d="M9 8L29 4 23 20 5 21Z" fill="#f3d47e" />
          <path d="M23 20L35 19 30 34Z" fill="#e6bb55" />
        </svg>
      );
    case "goldLight":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M7 11L26 3 35 15 31 31 15 37 4 25Z" fill="#dfb34f" stroke="#aa7924" strokeWidth="1" />
          <path d="M7 11L26 3 22 21 4 25Z" fill="#fff0b5" />
          <path d="M22 21L31 31 15 37Z" fill="#c18e2e" />
        </svg>
      );
    case "delicateFlake":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <g fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.95">
            <path d="M20 4v32M6.1 12l27.8 16M6.1 28l27.8-16" />
            <path d="M16.5 7.5 20 11l3.5-3.5M16.5 32.5 20 29l3.5 3.5" strokeWidth="1.3" />
            <path d="M9.5 14 14 15.3 12.6 10.6M30.5 26 26 24.7 27.4 29.4" strokeWidth="1.3" />
            <path d="M12.6 29.4 14 24.7 9.5 26M27.4 10.6 26 15.3 30.5 14" strokeWidth="1.3" />
          </g>
          <circle cx="20" cy="20" r="2.2" fill="#ffffff" />
        </svg>
      );
    case "flake":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={FLAKE_PATH} stroke="rgba(67,105,143,0.45)" strokeWidth="5" />
            <path d={FLAKE_PATH} stroke="#ffffff" strokeWidth="3.1" />
            <circle cx="20" cy="20" r="3.2" fill="#ffffff" />
          </g>
        </svg>
      );
    case "plum":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M20 7C31 5 34 17 29 26c-3 6-15 8-19 1C5 19 10 8 20 7Z" fill="#c94368" />
          <path d="M20 11c-5 5-5 15 0 20" fill="none" stroke="#f2a0ae" strokeWidth="2" opacity="0.7" />
        </svg>
      );
    case "plumLight":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M20 7C31 5 34 17 29 26c-3 6-15 8-19 1C5 19 10 8 20 7Z" fill="#e47c91" />
        </svg>
      );
    case "plumFlower":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} transform={`rotate(${r} 20 20)`} cx="20" cy="11" rx="7.5" ry="9" fill="#d75b7c" />
          ))}
          <circle cx="20" cy="20" r="3.8" fill="#ffe4b5" />
        </svg>
      );
    case "sakura":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path
            d="M20 10C12 2 4 8 6 20c1 9 8 15 14 18 7-4 14-10 14-19C35 8 27 2 20 10Z"
            fill="#f4a9bf"
            stroke="#d47794"
            strokeWidth="1.2"
          />
          <path d="M20 35C19 26 19 19 20 13c3 8 5 14 2 21" fill="#fff1f4" opacity="0.9" />
        </svg>
      );
    case "sakuraLight":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path
            d="M18 9C10 3 3 12 6 22c2 8 8 13 14 16 8-5 14-12 14-20C34 8 28 3 23 10l-3 4Z"
            fill="#ffdce5"
            stroke="#dc91a8"
            strokeWidth="1.4"
          />
          <path d="M20 35c0-9-1-14 1-20" fill="none" stroke="#f09bb2" strokeWidth="2" />
        </svg>
      );
    case "blossom":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          {[0, 72, 144, 216, 288].map((r) => (
            <path
              key={r}
              transform={`rotate(${r} 20 20)`}
              d="M20 20C10 17 10 5 16 3l4 3 4-3c6 2 6 14-4 17Z"
              fill="#f5b0c3"
              stroke="#d9849e"
              strokeWidth="0.8"
            />
          ))}
          <circle cx="20" cy="20" r="3.5" fill="#fff0d0" />
        </svg>
      );
    case "leaf":
      return <LeafSvg color="#659f3c" />;
    case "leafLight":
      return <LeafSvg color="#a8c958" />;
    case "movingCloud":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <g fill="#ffffff" style={{ filter: "blur(1.1px)" }}>
            <ellipse cx="12" cy="23" rx="7" ry="4.5" />
            <ellipse cx="20" cy="19" rx="7" ry="7" />
            <ellipse cx="27" cy="22" rx="7" ry="5" />
            <ellipse cx="20" cy="24" rx="14" ry="4" />
          </g>
        </svg>
      );
    case "dragonfly":
      return <DragonflySvg />;
    case "fwGold":
      return <FireworkBurstSvg color="#ffd77e" inner="#fff4ce" gradId={`${idPrefix}-fw-gold`} />;
    case "fwPink":
      return <FireworkBurstSvg color="#ff9eaa" inner="#fff0e8" gradId={`${idPrefix}-fw-pink`} />;
    case "fwBlue":
      return <FireworkBurstSvg color="#b4dfef" inner="#f4fcff" gradId={`${idPrefix}-fw-blue`} />;
    case "redMaple":
      return <MapleSvg color="#c94c2d" />;
    case "orangeMaple":
      return <MapleSvg color="#e58b32" />;
    case "goldMaple":
      return <MapleSvg color="#d6a33c" />;
    case "star":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="13" fill="#ffe9a3" opacity="0.16" />
          <circle cx="20" cy="20" r="8" fill="#ffe9a3" opacity="0.22" />
          <path d="M20 1c1.8 12 7 17.2 19 19-12 1.8-17.2 7-19 19-1.8-12-7-17.2-19-19C13 18.2 18.2 13 20 1Z" fill="#fff4c4" />
        </svg>
      );
    case "goldStar":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path
            d="M20 1c1.8 12 7 17.2 19 19-12 1.8-17.2 7-19 19-1.8-12-7-17.2-19-19C13 18.2 18.2 13 20 1Z"
            fill="#e6b844"
            stroke="#b88728"
            strokeWidth="1"
          />
        </svg>
      );
    default: {
      const exhaustive: never = kind;
      throw new Error(`Unhandled motion SVG kind: ${String(exhaustive)}`);
    }
  }
}

/**
 * Seasonal card frame matching StillLife(ratio="4:5", radius="md", fit="plinth") geometry (0 CLS).
 * Defers plate + cutout loading until near the viewport so top-page LCP is untouched,
 * runs WAAPI transform/opacity motion behind the product only after product decode(),
 * pauses when offscreen or when the tab is hidden, and disables motion under prefers-reduced-motion: reduce
 * while keeping festival lanterns visible as static scenery.
 */
export function SeasonalStillLife({ slug, alt, sizes, variant, cutout }: SeasonalStillLifeProps) {
  const idPrefix = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const itemRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const animationsRef = useRef<Animation[]>([]);

  const [nearViewport, setNearViewport] = useState(false);
  const [inViewport, setInViewport] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [decoded, setDecoded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const syncVisibility = () => setTabVisible(document.visibilityState !== "hidden");
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) {
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      setNearViewport(true);
      setInViewport(true);
      return;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearViewport(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "300px 0px", threshold: 0 },
    );
    loadObserver.observe(el);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry) {
          setInViewport(entry.isIntersecting);
        }
      },
      { rootMargin: "0px", threshold: 0.01 },
    );
    viewObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      viewObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    setDecoded(false);
  }, [slug, variant.id]);

  useEffect(() => {
    if (!nearViewport) {
      return;
    }
    const img = imgRef.current;
    if (!img) {
      return;
    }
    let cancelled = false;
    const markDecoded = () => {
      if (typeof img.decode === "function") {
        img
          .decode()
          .catch(() => {})
          .finally(() => {
            if (!cancelled) {
              setDecoded(true);
            }
          });
      } else if (!cancelled) {
        setDecoded(true);
      }
    };
    if (img.complete && img.naturalWidth > 0) {
      markDecoded();
    } else {
      img.addEventListener("load", markDecoded, { once: true });
    }
    return () => {
      cancelled = true;
      img.removeEventListener("load", markDecoded);
    };
  }, [nearViewport, slug, variant.id]);

  const specs = getSeasonalMotionSpec(variant.motion);
  const motionEnabled = !reducedMotion && decoded;
  const shouldRun = motionEnabled && inViewport && tabVisible;
  const visibleItems: readonly MotionItemSpec[] = nearViewport
    ? motionEnabled
      ? specs
      : specs.filter((item) => item.staticOnReducedMotion)
    : [];

  // Attach WAAPI animations once product has decoded and reduced motion is off.
  useEffect(() => {
    animationsRef.current.forEach((anim) => anim.cancel());
    animationsRef.current = [];

    if (!nearViewport || !motionEnabled) {
      return;
    }

    const created: Animation[] = [];
    for (const item of specs) {
      const node = itemRefs.current.get(item.id);
      if (!node || typeof node.animate !== "function") {
        continue;
      }
      const anim = node.animate(item.keyframes, {
        duration: item.duration,
        iterations: Infinity,
        delay: -item.phase * item.duration,
        fill: "both",
      });
      if (!inViewport || !tabVisible) {
        anim.pause();
      }
      created.push(anim);
    }
    animationsRef.current = created;

    return () => {
      created.forEach((anim) => anim.cancel());
      animationsRef.current = [];
    };
    // Play/pause transitions are handled by the effect below without recreating animations.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nearViewport, motionEnabled, specs, slug, variant.id]);

  // Pause when offscreen or tab is hidden; resume when visible again.
  useEffect(() => {
    for (const anim of animationsRef.current) {
      if (shouldRun) {
        if (anim.playState !== "running") {
          anim.play();
        }
      } else if (anim.playState !== "paused") {
        anim.pause();
      }
    }
  }, [shouldRun]);

  const cutoutSrc = drinkCutoutUrl(slug);
  const cutoutSrcSet = drinkCutoutSrcSet(slug);
  const platePosition = (cutout.wide && variant.art?.widePosition) || variant.art?.position || "50% 50%";

  return (
    <div
      ref={frameRef}
      className={cx(styles.frame, styles.r4x5, styles.radiusMd, styles.seasonal)}
      data-seasonal-variant={variant.id}
      data-seasonal-motion={variant.motion}
      data-seasonal-card={slug}
      data-motion-active={shouldRun ? "true" : undefined}
      data-motion-paused={motionEnabled && !shouldRun ? "true" : undefined}
    >
      {nearViewport ? (
        <>
          <img
            src={variant.plate}
            srcSet={`${variant.plate400} 400w, ${variant.plate} 800w`}
            sizes={sizes}
            width={800}
            height={1000}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className={styles.seasonalPlate}
            style={{ objectPosition: platePosition }}
          />
          {visibleItems.length > 0 ? (
            <div className={styles.seasonalMotionLayer} aria-hidden="true">
              {visibleItems.map((item) => (
                <div
                  key={item.id}
                  ref={(node) => {
                    if (node) {
                      itemRefs.current.set(item.id, node);
                    } else {
                      itemRefs.current.delete(item.id);
                    }
                  }}
                  className={cx(
                    styles.seasonalMotionItem,
                    item.staticOnReducedMotion && styles.seasonalMotionStatic,
                  )}
                  style={{
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                    width: `${item.w}cqw`,
                    height: `${item.h}cqw`,
                    marginLeft: `${-item.w / 2}cqw`,
                    marginTop: `${-item.h / 2}cqw`,
                    background: item.visual.type === "gradient" ? item.visual.background : undefined,
                    transformOrigin: item.topPivot ? "50% 0%" : undefined,
                    filter: item.filter,
                    mixBlendMode: item.mixBlendMode,
                  }}
                >
                  {item.visual.type === "svg" ? (
                    <MotionSvg kind={item.visual.kind} idPrefix={idPrefix} />
                  ) : item.visual.type === "image" ? (
                    <img
                      src={item.visual.src}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      draggable={false}
                      className={styles.seasonalMotionImg}
                    />
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}
          <span className={styles.seasonalFloor} aria-hidden="true" />
          <img
            ref={imgRef}
            src={cutoutSrc}
            srcSet={cutoutSrcSet}
            sizes={sizes}
            width={cutout.width}
            height={cutout.height}
            alt={alt}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className={styles.seasonalProduct}
          />
        </>
      ) : null}
    </div>
  );
}
