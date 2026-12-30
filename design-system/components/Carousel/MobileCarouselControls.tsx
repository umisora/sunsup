"use client";

import { useEffect, useRef, type FocusEvent } from "react";
import { cx } from "../../cx";
import { ArrowGlyph } from "../DrinkShelf/DrinkShelf";
import styles from "./MobileCarouselControls.module.css";

type MobileCarouselControlsProps = {
  index: number;
  count: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
};

/** Compact mobile-only pagination row (`1 / 3`) with 44px previous/next arrow buttons. */
export function MobileCarouselControls({
  index,
  count,
  canPrev,
  canNext,
  onPrev,
  onNext,
  className,
}: MobileCarouselControlsProps) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const focusedRef = useRef<"prev" | "next" | null>(null);

  const onButtonFocus = (side: "prev" | "next") => (event: FocusEvent<HTMLButtonElement>) => {
    if (event.currentTarget.matches(":focus-visible")) {
      focusedRef.current = side;
    }
  };

  const onButtonBlur = (side: "prev" | "next") => (event: FocusEvent<HTMLButtonElement>) => {
    // When React disables the focused button, browsers drop focus (relatedTarget is null);
    // keep focusedRef intact so the effect below can hand focus to the enabled sibling.
    if (focusedRef.current === side && event.relatedTarget !== null) {
      focusedRef.current = null;
    }
  };

  useEffect(() => {
    const active = document.activeElement;
    const droppedOrStuck = (el: HTMLButtonElement | null) => active === document.body || active === null || active === el;

    if (!canPrev && focusedRef.current === "prev" && droppedOrStuck(prevRef.current)) {
      focusedRef.current = "next";
      nextRef.current?.focus();
    } else if (!canNext && focusedRef.current === "next" && droppedOrStuck(nextRef.current)) {
      focusedRef.current = "prev";
      prevRef.current?.focus();
    }
  }, [canPrev, canNext]);

  if (count <= 1) {
    return null;
  }

  return (
    <div className={cx(styles.controls, className)}>
      <button
        ref={prevRef}
        type="button"
        className={cx(styles.button, styles.prev)}
        aria-label="前へ"
        disabled={!canPrev}
        onClick={onPrev}
        onFocus={onButtonFocus("prev")}
        onBlur={onButtonBlur("prev")}
      >
        <ArrowGlyph />
      </button>
      <p className={styles.status} aria-live="polite" aria-atomic="true">
        <span className={styles.current}>{index + 1}</span>
        {" / "}
        <span className={styles.total}>{count}</span>
      </p>
      <button
        ref={nextRef}
        type="button"
        className={cx(styles.button, styles.next)}
        aria-label="次へ"
        disabled={!canNext}
        onClick={onNext}
        onFocus={onButtonFocus("next")}
        onBlur={onButtonBlur("next")}
      >
        <ArrowGlyph />
      </button>
    </div>
  );
}
