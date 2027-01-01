"use client";

import { useEffect } from "react";
import { addDwell } from "@/lib/drink-order";

/** Records visible time on this drink page in localStorage, for 「前に見たドリンク」. Nothing leaves the browser. */
export function DrinkDwell({ slug }: { slug: string }) {
  useEffect(() => {
    let since = document.visibilityState === "visible" ? Date.now() : null;
    let pending = 0;

    const pause = () => {
      if (since !== null) {
        pending += Date.now() - since;
        since = null;
      }
    };
    const save = () => {
      pause();
      if (pending > 0) {
        addDwell(window.localStorage, slug, pending);
        pending = 0;
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        since = Date.now();
      } else {
        save();
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", save);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", save);
      save();
    };
  }, [slug]);

  return null;
}
