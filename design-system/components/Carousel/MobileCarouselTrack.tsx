"use client";

import { Children, type ReactNode } from "react";
import { MobileCarouselControls } from "./MobileCarouselControls";
import styles from "./MobileCarouselControls.module.css";
import { useMobileCarousel } from "./useMobileCarousel";

type TrackTag = "div" | "ol" | "ul";

type MobileCarouselTrackProps = {
  as?: TrackTag;
  className?: string;
  label?: string;
  children: ReactNode;
};

/** Wraps a responsive grid that becomes a horizontal carousel on mobile with swipe, keyboard, and 1 / N controls. */
export function MobileCarouselTrack({ as = "div", className, label, children }: MobileCarouselTrackProps) {
  const count = Children.count(children);
  const { trackRef, index, canPrev, canNext, goPrev, goNext, onKeyDown } = useMobileCarousel<HTMLElement>(count);

  const track = (() => {
    switch (as) {
      case "div":
        return (
          <div
            ref={(node) => {
              trackRef.current = node;
            }}
            className={className}
            aria-label={label}
          >
            {children}
          </div>
        );
      case "ol":
        return (
          <ol
            ref={(node) => {
              trackRef.current = node;
            }}
            className={className}
            aria-label={label}
          >
            {children}
          </ol>
        );
      case "ul":
        return (
          <ul
            ref={(node) => {
              trackRef.current = node;
            }}
            className={className}
            aria-label={label}
          >
            {children}
          </ul>
        );
      default: {
        const exhaustive: never = as;
        return exhaustive;
      }
    }
  })();

  return (
    <div className={styles.carousel} onKeyDown={onKeyDown}>
      {track}
      <MobileCarouselControls
        index={index}
        count={count}
        canPrev={canPrev}
        canNext={canNext}
        onPrev={goPrev}
        onNext={goNext}
      />
    </div>
  );
}
