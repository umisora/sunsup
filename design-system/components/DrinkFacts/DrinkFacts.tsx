import type { ReactNode } from "react";
import textStyles from "../Text/Text.module.css";
import { Text } from "../Text/Text";
import styles from "./DrinkFacts.module.css";

type DrinkFactRow = {
  label: string;
  value: ReactNode;
};

type DrinkFactsProps = {
  id: string;
  rows: readonly DrinkFactRow[];
  sourceHref: string;
};

/** Maker ingredients and calories. Rendered only when the drink has cited facts. */
export function DrinkFacts({ id, rows, sourceHref }: DrinkFactsProps) {
  return (
    <div className={styles.block} data-reveal>
      <table className={styles.table}>
        <caption className={styles.caption}>
          <Text as="h2" id={id} variant="title">
            原材料とカロリー
          </Text>
        </caption>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td>{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.source}>
        <a className={textStyles.link} href={sourceHref} rel="nofollow noopener">
          出典：メーカー公式ページ
        </a>
      </p>
    </div>
  );
}
