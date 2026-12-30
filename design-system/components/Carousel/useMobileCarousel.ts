"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";

type MobileCarouselState<T extends HTMLElement> = {
  trackRef: RefObject<T | null>;
  index: number;
  count: number;
  canPrev: boolean;
  canNext: boolean;
  goTo: (nextIndex: number) => void;
  goPrev: () => void;
  goNext: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
};

function snapEdge(track: HTMLElement): number {
  const rect = track.getBoundingClientRect();
  const padStart = Number.parseFloat(getComputedStyle(track).paddingInlineStart) || 0;
  return rect.left + padStart;
}

function nearestSlideIndex(track: HTMLElement, count: number): number {
  const slides = track.children;
  const limit = Math.min(count, slides.length);
  if (limit <= 1) {
    return 0;
  }
  const edge = snapEdge(track);
  let best = 0;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (let i = 0; i < limit; i += 1) {
    const child = slides[i];
    if (!(child instanceof HTMLElement)) {
      continue;
    }
    const distance = Math.abs(child.getBoundingClientRect().left - edge);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = i;
    }
  }
  return best;
}

function isScrollable(track: HTMLElement): boolean {
  return track.scrollWidth > track.clientWidth + 1;
}

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Tracks active slide index, programmatic prev/next navigation, and keyboard controls
 * for horizontal scroll-snap carousels on mobile viewports.
 */
export function useMobileCarousel<T extends HTMLElement>(count: number): MobileCarouselState<T> {
  const trackRef = useRef<T | null>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const targetRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const clearTarget = useCallback(() => {
    targetRef.current = null;
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const clamped = count > 0 ? Math.min(indexRef.current, count - 1) : 0;
    if (clamped !== indexRef.current) {
      indexRef.current = clamped;
      setIndex(clamped);
    }
  }, [count]);

  const syncFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || count <= 1 || !isScrollable(track)) {
      return;
    }
    const measured = nearestSlideIndex(track, count);
    if (targetRef.current !== null) {
      if (measured === targetRef.current) {
        clearTarget();
      } else {
        return;
      }
    }
    if (measured !== indexRef.current) {
      indexRef.current = measured;
      setIndex(measured);
    }
  }, [count, clearTarget]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || count <= 1) {
      return;
    }

    const scheduleSync = () => {
      if (rafRef.current !== null) {
        return;
      }
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        syncFromScroll();
      });
    };

    const onScrollEnd = () => {
      clearTarget();
      syncFromScroll();
    };

    const onManual = () => {
      clearTarget();
    };

    const onResize = () => {
      clearTarget();
      syncFromScroll();
    };

    track.addEventListener("scroll", scheduleSync, { passive: true });
    track.addEventListener("scrollend", onScrollEnd, { passive: true });
    track.addEventListener("touchstart", onManual, { passive: true });
    track.addEventListener("pointerdown", onManual, { passive: true });
    track.addEventListener("wheel", onManual, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    syncFromScroll();

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      clearTarget();
      track.removeEventListener("scroll", scheduleSync);
      track.removeEventListener("scrollend", onScrollEnd);
      track.removeEventListener("touchstart", onManual);
      track.removeEventListener("pointerdown", onManual);
      track.removeEventListener("wheel", onManual);
      window.removeEventListener("resize", onResize);
    };
  }, [count, syncFromScroll, clearTarget]);

  const goTo = useCallback(
    (nextIndex: number) => {
      const track = trackRef.current;
      if (!track || count <= 1) {
        return;
      }
      const clamped = Math.max(0, Math.min(count - 1, nextIndex));
      const slide = track.children[clamped];
      if (!(slide instanceof HTMLElement)) {
        return;
      }
      const edge = snapEdge(track);
      const left = Math.max(0, track.scrollLeft + (slide.getBoundingClientRect().left - edge));
      const reduced = prefersReducedMotion();

      clearTarget();
      indexRef.current = clamped;
      setIndex(clamped);

      if (!reduced) {
        targetRef.current = clamped;
        settleTimerRef.current = window.setTimeout(() => {
          clearTarget();
          syncFromScroll();
        }, 500);
      }

      track.scrollTo({
        left,
        behavior: reduced ? "auto" : "smooth",
      });
    },
    [count, clearTarget, syncFromScroll],
  );

  const goPrev = useCallback(() => {
    goTo(indexRef.current - 1);
  }, [goTo]);

  const goNext = useCallback(() => {
    goTo(indexRef.current + 1);
  }, [goTo]);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }
      const track = trackRef.current;
      if (!track || count <= 1 || !isScrollable(track)) {
        return;
      }
      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          goTo(indexRef.current - 1);
          break;
        case "ArrowRight":
          event.preventDefault();
          goTo(indexRef.current + 1);
          break;
        case "Home":
          event.preventDefault();
          goTo(0);
          break;
        case "End":
          event.preventDefault();
          goTo(count - 1);
          break;
        default:
          break;
      }
    },
    [count, goTo],
  );

  return {
    trackRef,
    index,
    count,
    canPrev: index > 0,
    canNext: index < count - 1,
    goTo,
    goPrev,
    goNext,
    onKeyDown,
  };
}
