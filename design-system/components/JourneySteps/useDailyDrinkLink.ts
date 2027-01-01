"use client";

import { useEffect, useState } from "react";
import { JOURNEY } from "../../journey";
import { dailyJourneyDrink, type JourneyDrink } from "@/lib/journey-drink";
import { captureDrinkListClick } from "@/lib/web-analytics";

/** Daily drink for the journey's drink step. The server HTML keeps the fixed kimino-yuzu link. */
export function useDailyDrinkLink(): { href: string; onClick: () => void } {
  const [slug, setSlug] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    void import("@/data/journey-drinks.json")
      .then((mod) => {
        if (alive) {
          setSlug(dailyJourneyDrink(mod.default as JourneyDrink[], { search: window.location.search }));
        }
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);
  return {
    href: slug ? "/drink/" + slug + "/" : JOURNEY.drink.href,
    onClick: () =>
      captureDrinkListClick({
        drinkSlug: slug ?? "kimino-yuzu",
        listPage: window.location.pathname,
        position: 2,
        source: "journey_step",
      }),
  };
}
