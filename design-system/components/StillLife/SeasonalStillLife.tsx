"use client";

import { useEffect, useRef, useState } from "react";
import {
  drinkCutoutSrcSet,
  drinkCutoutUrl,
  type DrinkCutoutInfo,
  type SeasonalVariant,
} from "@/lib/seasonal-cards";
import { cx } from "../../cx";
import styles from "./StillLife.module.css";

type SeasonalStillLifeProps = {
  slug: string;
  alt: string;
  sizes: string;
  variant: SeasonalVariant;
  cutout: DrinkCutoutInfo;
};

/**
 * Seasonal card frame matching StillLife(ratio="4:5", radius="md", fit="plinth") geometry (0 CLS).
 * Defers plate + cutout loading until near the viewport so top-page LCP is untouched,
 * starts subtle GPU motion only after product decode(), pauses when offscreen,
 * and disables motion completely under prefers-reduced-motion: reduce.
 */
export function SeasonalStillLife({ slug, alt, sizes, variant, cutout }: SeasonalStillLifeProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [inViewport, setInViewport] = useState(false);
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
        img.decode().catch(() => {}).finally(() => {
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

  const cutoutSrc = drinkCutoutUrl(slug);
  const cutoutSrcSet = drinkCutoutSrcSet(slug);
  const platePosition = (cutout.wide && variant.art?.widePosition) || variant.art?.position || "50% 50%";
  const glow = variant.art?.glow;
  const hasFlakes = variant.art?.flakes === "gold";
  const motionEnabled = !reducedMotion && decoded;

  return (
    <div
      ref={frameRef}
      className={cx(
        styles.frame,
        styles.r4x5,
        styles.radiusMd,
        styles.seasonal,
        motionEnabled && styles.seasonalMotion,
      )}
      data-seasonal-variant={variant.id}
      data-seasonal-card={slug}
      data-motion-active={motionEnabled && inViewport ? "true" : undefined}
      data-motion-paused={motionEnabled && !inViewport ? "true" : undefined}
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
          {!reducedMotion && glow ? (
            <span
              className={styles.seasonalGlow}
              aria-hidden="true"
              style={{
                left: glow.left,
                top: glow.top,
                width: glow.width,
                height: glow.height,
                background: `radial-gradient(circle, ${glow.color} 0%, ${glow.midColor} 46%, transparent 72%)`,
              }}
            />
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
          {!reducedMotion && hasFlakes ? (
            <span className={styles.seasonalFlakes} aria-hidden="true">
              <span className={cx(styles.seasonalFlake, styles.flake1)} />
              <span className={cx(styles.seasonalFlake, styles.flake2)} />
              <span className={cx(styles.seasonalFlake, styles.flake3)} />
              <span className={cx(styles.seasonalFlake, styles.flake4)} />
            </span>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
