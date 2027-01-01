"use client";

import Link from "next/link";
import { JOURNEY, JOURNEY_ORDER, type JourneyStep } from "../../journey";
import { useDailyDrinkLink } from "./useDailyDrinkLink";
import styles from "./JourneySteps.module.css";

export function JourneySteps({ current }: { current: JourneyStep }) {
  const daily = useDailyDrinkLink();
  return (
    <nav aria-label="飲み会とドリンク" data-intro>
      <ol className={styles.steps}>
        {JOURNEY_ORDER.map((step) => (
          <li key={step}>
            <Link
              href={step === "drink" ? daily.href : JOURNEY[step].href}
              className={styles.item}
              aria-current={step === current ? "step" : undefined}
              onClick={step === "drink" ? daily.onClick : undefined}
            >
              <span className={styles.no}>{JOURNEY[step].no}</span>
              <span>{JOURNEY[step].label}</span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
