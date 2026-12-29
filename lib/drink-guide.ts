import compareJson from "../data/drink-compare.json";
import sceneFactsJson from "../data/scene-facts.json";
import { getDrink } from "./drinks";
import { SCENES, scenePath, type Scene } from "./scenes";
import { servingUnit } from "./servings";

/**
 * Extra sections for drink pages and scene pages, kept as data so more drinks can be added later.
 * - data/drink-compare.json: 「近いドリンクとの比較」 tables, one per drink page.
 * - data/scene-facts.json: official figures for drinks listed on scene pages.
 * Every value must come from the maker's official page. A value that could not be checked is left out,
 * and a cell with no value stays blank rather than showing 「—」 or 「不明」.
 */

export type CompareColumn = { key: string; label: string };

export type CompareRow = {
  slug: string;
  name: string;
  href?: string;
  cells: Record<string, string>;
  current: boolean;
};

export type CompareTable = {
  heading: string;
  columns: CompareColumn[];
  rows: CompareRow[];
  note?: string;
  sources: string[];
};

type CompareRecord = {
  heading: string;
  columns: CompareColumn[];
  rows: { slug: string; name?: string; cells: Record<string, string>; source: string }[];
  note?: string;
};

const COMPARE = compareJson as unknown as Record<string, CompareRecord>;

export function drinkCompare(slug: string): CompareTable | null {
  const record = COMPARE[slug];
  if (!record || record.rows.length < 2) {
    return null;
  }
  const rows = record.rows.map((row) => {
    const drink = getDrink(row.slug);
    return {
      slug: row.slug,
      name: drink?.name ?? row.name ?? row.slug,
      href: drink ? `/drink/${drink.slug}/` : undefined,
      cells: row.cells,
      current: row.slug === slug,
    };
  });
  // Drop a column that no row fills.
  // Keep a column only when the drink's own row and at least one other row have a checked value.
  const own = rows.find((row) => row.current);
  const columns = record.columns.filter(
    (column) =>
      (!own || (own.cells[column.key] ?? "").trim() !== "") &&
      rows.some((row) => !row.current && (row.cells[column.key] ?? "").trim() !== ""),
  );
  const sources = [...new Set(record.rows.map((row) => row.source).filter(Boolean))];
  return { heading: record.heading, columns, rows, note: record.note, sources };
}

export type ServingPlace = {
  sceneSlug: string;
  sceneShort: string;
  sceneHref: string;
  groupTitle: string;
  sentence: string;
};

/**
 * One sentence per scene group, keyed "<scene slug>/<group id>".
 * The pilot sentences approved on 2026-12-29 are used as written; the others follow the same pattern.
 */
const GROUP_SENTENCES: Record<string, string> = {
  "bonenkai/table": "忘年会・新年会では、テーブルの真ん中に置いて、グラスに注ぎ分ける大きな瓶として紹介しています。",
  "bonenkai/single": "忘年会・新年会では、乾杯のときにひとり1本ずつ配る小さな瓶として紹介しています。",
  "bonenkai/dry": "忘年会・新年会では、料理と一緒に飲む、甘くない一本として紹介しています。",
  "kaisha/kanpai": "会社の飲み会では、乾杯のときに手に持つ瓶として紹介しています。",
  "kaisha/can": "会社の飲み会では、ひとりで飲みきれる小さな缶として紹介しています。",
  "kaisha/meal": "会社の飲み会では、食事と一緒に飲む、甘くない一本として紹介しています。",
  "kansougeikai/kanpai": "歓送迎会では、乾杯のときにそろえる瓶として紹介しています。",
  "kansougeikai/gift": "歓送迎会では、主役に渡す一本として紹介しています。",
  "kansougeikai/light": "歓送迎会では、食事と一緒に飲む、甘さ控えめの一本として紹介しています。",
  "sashiire/local": "差し入れでは、土地の名前が入った瓶として紹介しています。",
  "sashiire/can": "差し入れでは、配りやすい小さな缶として紹介しています。",
  "sashiire/plain": "差し入れでは、甘くないお茶や炭酸水として紹介しています。",
  "okurimono/label": "贈りものでは、ラベルで選ぶ瓶として紹介しています。",
  "okurimono/family": "贈りものでは、家族で分けられる大きな瓶として紹介しています。",
  "okurimono/dry": "贈りものでは、甘くない一本として紹介しています。",
};

export type ServingGuide = {
  places: ServingPlace[];
  serving?: string;
};

/** Scene groups that list this drink. Null when the drink is on no scene page, so the section is not shown. */
/** Drinks that show 「集まりでの出し方」. The pilot shows it on its four drinks that appear on scene pages. */
const SERVING_SLUGS = new Set(Object.keys(COMPARE));

export function servingGuide(slug: string): ServingGuide | null {
  if (!SERVING_SLUGS.has(slug)) {
    return null;
  }
  const places: ServingPlace[] = [];
  for (const scene of SCENES) {
    for (const group of scene.groups) {
      if (!group.slugs.includes(slug)) {
        continue;
      }
      const sentence = GROUP_SENTENCES[`${scene.slug}/${group.id}`];
      if (!sentence) {
        throw new Error(`no serving sentence for ${scene.slug}/${group.id}`);
      }
      places.push({
        sceneSlug: scene.slug,
        sceneShort: scene.short,
        sceneHref: scenePath(scene),
        groupTitle: group.title,
        sentence,
      });
    }
  }
  if (places.length === 0) {
    return null;
  }
  const drink = getDrink(slug);
  const unit = drink ? servingUnit(drink) : undefined;
  return { places, serving: unit && unit.people > 0 ? unit.text : undefined };
}

type SceneFactRecord = {
  volume?: string;
  ingredients?: string;
  juice?: string;
  calories?: string;
  source: string;
  checked: string;
};

const SCENE_FACTS = sceneFactsJson as {
  drinks: Record<string, SceneFactRecord>;
  pages: Record<string, { heading: string; calorieBasis?: string }>;
};

export type SceneFactColumn = { key: "volume" | "ingredients" | "juice" | "calories"; label: string };

export type SceneFactRow = {
  slug: string;
  name: string;
  href: string;
  cells: Partial<Record<SceneFactColumn["key"], string>>;
  source: string;
};

export type SceneFactGroup = {
  id: string;
  title: string;
  columns: SceneFactColumn[];
  rows: SceneFactRow[];
};

export type SceneFactTable = {
  heading: string;
  groups: SceneFactGroup[];
};

const SCENE_COLUMNS: SceneFactColumn[] = [
  { key: "volume", label: "容量" },
  { key: "ingredients", label: "原材料" },
  { key: "juice", label: "果汁" },
  { key: "calories", label: "カロリー" },
];

/** Official figures for the drinks of each group on a scene page. Null when the page has no table. */
export function sceneFactTable(scene: Scene): SceneFactTable | null {
  const page = SCENE_FACTS.pages[scene.slug];
  if (!page) {
    return null;
  }
  const groups: SceneFactGroup[] = [];
  for (const group of scene.groups) {
    const rows: SceneFactRow[] = [];
    const seen = new Set<string>();
    for (const slug of group.slugs) {
      const fact = SCENE_FACTS.drinks[slug];
      const drink = getDrink(slug);
      if (!fact || !drink || seen.has(slug)) {
        continue;
      }
      const cells: SceneFactRow["cells"] = {};
      for (const column of SCENE_COLUMNS) {
        const value = fact[column.key]?.trim();
        if (value) {
          cells[column.key] = value;
        }
      }
      if (Object.keys(cells).length === 0) {
        continue;
      }
      seen.add(slug);
      rows.push({ slug, name: drink.name, href: `/drink/${slug}/`, cells, source: fact.source });
    }
    if (rows.length === 0) {
      continue;
    }
    const columns = SCENE_COLUMNS.filter((column) => rows.some((row) => row.cells[column.key])).map((column) =>
      column.key === "calories" && page.calorieBasis ? { ...column, label: page.calorieBasis } : column,
    );
    groups.push({ id: group.id, title: group.title, columns, rows });
  }
  if (groups.length === 0) {
    return null;
  }
  return { heading: page.heading, groups };
}
