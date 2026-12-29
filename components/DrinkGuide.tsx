import textStyles from "../design-system/components/Text/Text.module.css";
import { Text } from "@/design-system";
import type { CompareTable, SceneFactTable, ServingGuide } from "@/lib/drink-guide";
import styles from "./DrinkGuide.module.css";

function SourceLinks({ sources }: { sources: readonly string[] }) {
  const unique = [...new Set(sources)];
  if (unique.length === 0) {
    return null;
  }
  return (
    <p className={styles.source}>
      {unique.map((href, index) => (
        <span key={href}>
          {index > 0 ? "、" : ""}
          <a className={textStyles.link} href={href} rel="nofollow noopener">
            {"出典：メーカー公式ページ" + (unique.length > 1 ? String(index + 1) : "")}
          </a>
        </span>
      ))}
    </p>
  );
}

/** Where this drink is introduced on scene pages, and how many people one bottle serves. */
export function ServingGuideBlock({ id, guide }: { id: string; guide: ServingGuide }) {
  return (
    <div className={styles.block} data-reveal>
      <Text as="h2" id={id} variant="title">
        集まりでの出し方
      </Text>
      <ul className={styles.places}>
        {guide.places.map((place) => (
          <li key={`${place.sceneSlug}-${place.groupTitle}`} className={styles.place}>
            <Text variant="body">{place.sentence}</Text>
            <Text variant="small" tone="secondary">
              <a className={textStyles.link} href={place.sceneHref}>
                {place.sceneShort}のページ
              </a>
              ：{place.groupTitle}
            </Text>
          </li>
        ))}
      </ul>
      {guide.serving ? <p className={styles.serving}>人数の目安：{guide.serving}</p> : null}
    </div>
  );
}

/** Nearby drinks compared with official figures. */
export function CompareTableBlock({ id, table }: { id: string; table: CompareTable }) {
  return (
    <div className={styles.block} data-reveal>
      <Text as="h2" id={id} variant="title">
        {table.heading}
      </Text>
      <div className={styles.scroll}>
        <table className={styles.table} role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">品名</th>
              {table.columns.map((column) => (
                <th key={column.key} role="columnheader" scope="col">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {table.rows.map((row) => (
              <tr role="row" key={row.slug} className={row.current ? styles.current : undefined}>
                <th role="rowheader" scope="row">
                  {row.href && !row.current ? <a href={row.href}>{row.name}</a> : row.name}
                </th>
                {table.columns.map((column) => (
                  <td key={column.key} role="cell" data-label={column.label}>{row.cells[column.key] ?? ""}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note ? <p className={styles.note}>{table.note}</p> : null}
      <SourceLinks sources={table.sources} />
    </div>
  );
}

/** Official figures for the drinks listed on a scene page, grouped as the page groups them. */
export function SceneFactsBlock({ id, table }: { id: string; table: SceneFactTable }) {
  return (
    <div className={styles.block} data-reveal>
      <Text as="h2" id={id} variant="title">
        {table.heading}
      </Text>
      {table.groups.map((group) => (
        <div key={group.id} className={styles.group}>
          <Text as="h3" variant="lead">
            {group.title}
          </Text>
          <div className={styles.scroll}>
            <table className={styles.table} role="table">
              <thead role="rowgroup">
                <tr role="row">
                  <th role="columnheader" scope="col">品名</th>
                  {group.columns.map((column) => (
                    <th key={column.key} role="columnheader" scope="col">
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody role="rowgroup">
                {group.rows.map((row) => (
                  <tr role="row" key={row.slug}>
                    <th role="rowheader" scope="row">
                      <a href={row.href}>{row.name}</a>
                    </th>
                    {group.columns.map((column) => (
                      <td key={column.key} role="cell" data-label={column.label}>{row.cells[column.key] ?? ""}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <SourceLinks sources={group.rows.map((row) => row.source)} />
        </div>
      ))}
    </div>
  );
}
