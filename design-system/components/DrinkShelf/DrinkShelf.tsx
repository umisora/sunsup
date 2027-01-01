import Link from "next/link";
import { cx } from "../../cx";
import { ExternalPhoto, StillLife } from "../StillLife/StillLife";
import { SoftBreak } from "../Text/Text";
import styles from "./DrinkShelf.module.css";

export type DrinkShelfItem = {
  slug: string;
  name: string;
  size: string;
  stillUrl: string;
  /** Client-side list ordering: shown position (1-based) and why the drink is there. */
  listPosition?: number;
  listSource?: string;
};

type DrinkShelfProps = {
  drinks: readonly DrinkShelfItem[];
  /** The first shelf on the page. Its opening stills load with the first screen. */
  opening?: boolean;
  /** Skip layout until this shelf nears the viewport. Keep the opening shelf off. */
  defer?: boolean;
  /** Name, size and a crawlable link only. Used on /drink/ so the HTML stays small. */
  lite?: boolean;
};

const EAGER_STILLS = 6;

function folio(index: number): string {
  return String(index + 1).padStart(3, "0");
}

export function ArrowGlyph() {
  return (
    <svg viewBox="0 0 24 12" aria-hidden="true">
      <path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/**
 * Drinks on the table: a still beside its name, in columns once the shelf is wide.
 * Every still stands on the same plinth. A drink with no still is a line only — no frame, no stand-in photograph.
 */
export function DrinkShelf({ drinks, opening = false, defer = false, lite = false }: DrinkShelfProps) {
  if (lite) {
    return (
      <div className={styles.block}>
        <ul className={cx(styles.ledger, styles.ledgerOnly)}>
          {drinks.map((drink, index) => (
            <li key={drink.slug}>
              <Link
                href={`/drink/${drink.slug}/`}
                className={styles.plain}
                data-list-slug={drink.listSource ? drink.slug : undefined}
                data-list-position={drink.listPosition}
                data-list-source={drink.listSource}
              >
                <span className={styles.no} aria-hidden="true">
                  {folio(index)}
                </span>
                <span className={styles.plainCopy}>
                  <span className={styles.name}>
                    <SoftBreak text={drink.name} />
                  </span>
                  <span className={styles.size}>{drink.size}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const pictured = drinks.filter((drink) => drink.stillUrl !== "");
  const plain = drinks.filter((drink) => drink.stillUrl === "");

  return (
    <div className={defer ? styles.defer : undefined}>
      <div className={styles.block}>
        {pictured.length > 0 ? (
          <ul className={styles.shelf}>
            {pictured.map((drink, index) => (
              <li key={drink.slug}>
                <Link
                  href={`/drink/${drink.slug}/`}
                  className={styles.entry}
                  data-list-slug={drink.listSource ? drink.slug : undefined}
                  data-list-position={drink.listPosition}
                  data-list-source={drink.listSource}
                >
                  <span className={styles.well}>
                    <StillLife ratio="fill" radius="sm" fit="plinth">
                      <ExternalPhoto
                        src={drink.stillUrl}
                        alt={drink.name}
                        priority={opening && index === 0}
                        lazy={!(opening && index < EAGER_STILLS)}
                        sizes="(max-width: 519px) 28vw, 120px"
                      />
                    </StillLife>
                  </span>
                  <span className={styles.copy}>
                    <span className={styles.no} aria-hidden="true">
                      {folio(index)}
                    </span>
                    <span className={styles.name}>
                      <SoftBreak text={drink.name} />
                    </span>
                    <span className={styles.size}>{drink.size}</span>
                  </span>
                  <span className={styles.go} aria-hidden="true">
                    <ArrowGlyph />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
        {plain.length > 0 ? (
          <ul className={cx(styles.ledger, pictured.length === 0 && styles.ledgerOnly)}>
            {plain.map((drink, index) => (
              <li key={drink.slug}>
                <Link
                href={`/drink/${drink.slug}/`}
                className={styles.plain}
                data-list-slug={drink.listSource ? drink.slug : undefined}
                data-list-position={drink.listPosition}
                data-list-source={drink.listSource}
              >
                  <span className={styles.no} aria-hidden="true">
                    {folio(pictured.length + index)}
                  </span>
                  <span className={styles.plainCopy}>
                    <span className={styles.name}>
                      <SoftBreak text={drink.name} />
                    </span>
                    <span className={styles.size}>{drink.size}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
