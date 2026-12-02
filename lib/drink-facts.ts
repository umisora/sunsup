import factsJson from "../data/drink-facts.json";

/** Row order on the drink page. A blank field is left out, not shown as empty or 「不明」. */
const ROW_DEFS = [
  ["ingredients", "原材料"],
  ["volume", "内容量"],
  ["calories", "カロリー"],
  ["juice", "果汁"],
  ["carbonated", "炭酸"],
] as const;

export const FACT_LABELS = ROW_DEFS.map(([, label]) => label);

type FactField = (typeof ROW_DEFS)[number][0];
type FactLabel = (typeof ROW_DEFS)[number][1];

type FactRecord = Partial<Record<FactField, string>> & { source?: string };

const FACTS = factsJson as Record<string, FactRecord>;

export type DrinkFactRow = {
  label: FactLabel;
  value: string;
};

export type DrinkFactTable = {
  rows: DrinkFactRow[];
  source: string;
};

function filled(value: string | undefined): string {
  return value?.trim() ?? "";
}

export function drinkFactSlugs(): readonly string[] {
  return Object.keys(FACTS);
}

/** Facts for one drink, or null when this slug has no cited maker table. */
export function drinkFacts(slug: string): DrinkFactTable | null {
  const record = FACTS[slug];
  if (!record) {
    return null;
  }
  const rows = ROW_DEFS.flatMap(([field, label]) => {
    const value = filled(record[field]);
    return value ? [{ label, value }] : [];
  });
  const source = filled(record.source);
  if (rows.length === 0 || source === "") {
    return null;
  }
  return { rows, source };
}
