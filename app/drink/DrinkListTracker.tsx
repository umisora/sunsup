"use client";

import { useEffect } from "react";
import { captureDrinkListClick, captureDrinkListImpression, type DrinkListSource } from "@/lib/web-analytics";

const SOURCES = new Set(["seasonal_front", "rotated", "recent_row"]);

function readCard(anchor: Element, listPage: string) {
  const slug = anchor.getAttribute("data-list-slug");
  const source = anchor.getAttribute("data-list-source");
  const position = Number.parseInt(anchor.getAttribute("data-list-position") ?? "", 10);
  if (!slug || !source || !SOURCES.has(source) || !Number.isInteger(position)) {
    return null;
  }
  return { drinkSlug: slug, listPage, position, source: source as DrinkListSource };
}

/**
 * Logs drink_list_impression when a list card enters the viewport (once per card
 * per pageview, flushed in small batches) and drink_list_click when it is tapped.
 */
export function DrinkListTracker({ listPage }: { listPage: string }) {
  useEffect(() => {
    const seen = new Set<Element>();
    let queue: Element[] = [];
    let timer: number | undefined;

    const flush = () => {
      timer = undefined;
      const batch = queue;
      queue = [];
      for (const anchor of batch) {
        const card = readCard(anchor, listPage);
        if (card) {
          captureDrinkListImpression(card);
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !seen.has(entry.target)) {
            seen.add(entry.target);
            observer.unobserve(entry.target);
            queue.push(entry.target);
          }
        }
        if (queue.length > 0 && timer === undefined) {
          timer = window.setTimeout(flush, 1000);
        }
      },
      { threshold: 0.5 },
    );

    const watched = new WeakSet<Element>();
    const scan = () => {
      for (const anchor of document.querySelectorAll("a[data-list-slug]")) {
        if (!watched.has(anchor) && !seen.has(anchor)) {
          watched.add(anchor);
          observer.observe(anchor);
        }
      }
    };
    scan();
    // Cards get their list attributes after the ordering effect, and the recent row mounts late.
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-list-slug"] });

    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest("a[data-list-slug]") : null;
      if (!target) {
        return;
      }
      const card = readCard(target, listPage);
      if (card) {
        captureDrinkListClick(card);
      }
    };
    document.addEventListener("click", onClick, true);
    const onHide = () => flush();
    window.addEventListener("pagehide", onHide);

    return () => {
      observer.disconnect();
      mutations.disconnect();
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("pagehide", onHide);
      if (timer !== undefined) {
        window.clearTimeout(timer);
      }
      flush();
    };
  }, [listPage]);

  return null;
}
