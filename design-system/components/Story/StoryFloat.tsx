"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import type { StoryImageSpec } from "./types";
import styles from "./StoryFloat.module.css";

type StoryFloatProps = {
  place: string;
  href: string;
  eyebrow?: string;
  label: string;
  image: StoryImageSpec;
  /** Keep hidden until this store section has scrolled completely above the viewport. */
  storeAnchorId?: string;
};

function cardSrcSet(image: StoryImageSpec): string {
  return image.widths.map((w) => `${image.basePath}-${w}.webp ${w}w`).join(", ");
}

function storageKey(place: string): string {
  return `stylish:story-float-closed:${place}`;
}

function readDismissed(place: string): boolean {
  try {
    return window.sessionStorage.getItem(storageKey(place)) === "1";
  } catch {
    return false;
  }
}

function saveDismissed(place: string): void {
  try {
    window.sessionStorage.setItem(storageKey(place), "1");
  } catch {
    // Ignore storage errors in restricted browsing modes.
  }
}

/**
 * Compact floating editorial card at bottom right on drink pages whose maker has a story-surface page.
 * Fixed position (zero CLS), appears after scrolling past the first screen, hides near the story banner,
 * TableCard buy buttons, and footer, sits cleanly above StoreDock with safe-area insets, and remembers session close.
 */
export function StoryFloat({
  place,
  href,
  eyebrow = "このドリンクのつくり手",
  label,
  image,
  storeAnchorId = "store-row",
}: StoryFloatProps) {
  const [dismissed, setDismissed] = useState(false);
  const [shown, setShown] = useState(false);
  const [dockBottom, setDockBottom] = useState<number | null>(null);

  useEffect(() => {
    if (readDismissed(place)) {
      setDismissed(true);
      return;
    }

    const nearHidden = new Set<Element>();
    const coverHidden = new Set<Element>();

    const updateVisibility = () => {
      const pastFirstScreen = window.scrollY >= window.innerHeight;
      const storeAnchor = document.getElementById(storeAnchorId);
      const storeCleared = !storeAnchor || storeAnchor.getBoundingClientRect().bottom <= 0;
      setShown(pastFirstScreen && storeCleared && nearHidden.size === 0 && coverHidden.size === 0);
    };

    const nearObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            nearHidden.add(entry.target);
          } else {
            nearHidden.delete(entry.target);
          }
        }
        updateVisibility();
      },
      { rootMargin: "80px 0px 80px 0px" },
    );

    const coverObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          coverHidden.add(entry.target);
        } else {
          coverHidden.delete(entry.target);
        }
      }
      updateVisibility();
    });

    document.querySelectorAll("[data-story-banner], footer").forEach((el) => nearObserver.observe(el));
    document.querySelectorAll("[data-dock-cover]").forEach((el) => coverObserver.observe(el));

    const measureDock = () => {
      const dock = document.querySelector<HTMLElement>("[data-store-dock]");
      if (!dock || !dock.hasAttribute("data-shown")) {
        setDockBottom(null);
        return;
      }
      const computedBottom = Number.parseFloat(window.getComputedStyle(dock).bottom) || 0;
      setDockBottom(Math.ceil(computedBottom + dock.offsetHeight + 12));
    };

    const dock = document.querySelector<HTMLElement>("[data-store-dock]");
    const dockMutation = dock ? new MutationObserver(measureDock) : null;
    if (dock && dockMutation) {
      dockMutation.observe(dock, { attributes: true, attributeFilter: ["data-shown"] });
    }
    const dockResize = dock && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measureDock) : null;
    if (dock && dockResize) {
      dockResize.observe(dock);
    }

    const onScroll = () => updateVisibility();
    const onResize = () => {
      updateVisibility();
      measureDock();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    updateVisibility();
    measureDock();

    return () => {
      nearObserver.disconnect();
      coverObserver.disconnect();
      dockMutation?.disconnect();
      dockResize?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [place, storeAnchorId]);

  if (dismissed) {
    return null;
  }

  const visible = shown;
  const fallbackSrc = `${image.basePath}-${image.widths[0]}.webp`;
  const imgStyle: CSSProperties | undefined = image.position ? { objectPosition: image.position } : undefined;
  const wrapStyle =
    dockBottom !== null ? ({ "--story-float-bottom": `${dockBottom}px` } as CSSProperties) : undefined;

  const handleClose = () => {
    saveDismissed(place);
    setDismissed(true);
  };

  return (
    <aside
      data-place={place}
      data-story-float="true"
      data-shown={visible || undefined}
      aria-label={label}
      aria-hidden={!visible || undefined}
      className={styles.wrap}
      style={wrapStyle}
    >
      <div className={styles.card}>
        <Link href={href} className={styles.link} tabIndex={visible ? undefined : -1}>
          <span className={styles.media} aria-hidden="true">
            <img
              src={fallbackSrc}
              srcSet={cardSrcSet(image)}
              sizes="(max-width: 767px) 162px, 210px"
              width={image.width}
              height={image.height}
              alt=""
              loading="lazy"
              decoding="async"
              className={styles.photo}
              style={imgStyle}
            />
          </span>
          <span className={styles.body}>
            <span className={styles.eyebrow}>{eyebrow}</span>
            <span className={styles.titleRow}>
              <span className={styles.title}>{label}</span>
              <span className={styles.arrow} aria-hidden="true">
                <svg viewBox="0 0 16 10">
                  <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
            </span>
          </span>
        </Link>
        <button
          type="button"
          className={styles.close}
          onClick={handleClose}
          aria-label="閉じる"
          tabIndex={visible ? undefined : -1}
        >
          <span className={styles.closeDisc} aria-hidden="true">
            <svg viewBox="0 0 12 12">
              <path d="M3 3 9 9M9 3 3 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      </div>
    </aside>
  );
}
