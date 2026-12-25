import { readFileSync } from "node:fs";
import { join } from "node:path";
import { demoteReasons, isDemoted } from "./demote";
import { rakutenAffiliateUrl } from "./rakuten-affiliate";
import { SITE_ORIGIN } from "./site-origin";

export { SITE_ORIGIN };

const COLUMNS = [
  "slug",
  "品名",
  "カテゴリ",
  "静物URL",
  "場",
  "見た目",
  "サイズ",
  "味",
  "公式URL",
  "AmazonURL",
  "楽天URL",
  "直販URL",
  "その他URL",
  "公開",
  "定番",
  "容器",
  "titleName",
] as const;

const REQUIRED = ["品名", "場", "見た目", "サイズ", "味"] as const;

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED_SLUGS = new Set(["shell"]);

export type Drink = {
  slug: string;
  name: string;
  category: string;
  stillUrl: string;
  place: string;
  look: string;
  size: string;
  taste: string;
  officialUrl: string;
  amazonUrl: string;
  rakutenUrl: string;
  directUrl: string;
  otherUrl: string;
  /** Nationwide convenience-store staple. Kept in the catalog, kept off the top-page stories. */
  generic: boolean;
  /** Container. Used to pick large bottles for a formal table. */
  vessel: string;
  /**
   * Optional short name for the document title only. Empty means the full product name.
   * Never a mechanical cut of `name`. The description always uses `name`.
   */
  titleName: string;
};

export type StoreLabel = "Amazon" | "楽天" | "公式ショップ" | "その他の通販" | "公式";

export type StoreRow = {
  label: StoreLabel;
  href: string;
  text: string;
};

type KnownShop = "askul" | "rakuten" | "yahoo" | "yodobashi" | "monotaro" | "tanomail" | "yamada";

type Column = (typeof COLUMNS)[number];

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") {
        i += 1;
      }
      row.push(field);
      field = "";
      if (row.some((cell) => cell.trim() !== "")) {
        rows.push(row);
      }
      row = [];
    } else {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((cell) => cell.trim() !== "")) {
      rows.push(row);
    }
  }

  return rows;
}

function isHttp(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/** A still shipped with the site at public/drinks/{name}.webp. */
const SITE_STILL = /^\/drinks\/[a-z0-9]+(?:-[a-z0-9]+)*\.webp$/;

/** Shared category stand-in. Not a product photo, so it is not a still. */
const FALLBACK_STILL = /^\/drinks\/fallback-[a-z0-9]+(?:-[a-z0-9]+)*\.webp$/;

const AMAZON_PRODUCT = /^\/(?:dp|gp\/product|gp\/aw\/d)\/[A-Za-z0-9]{10}(?:\/|$)/;

/** Document title and meta description for `/drink/`. The index page renders both. */
export const DRINK_INDEX_TITLE = "ドリンク一覧";
export const DRINK_INDEX_DESCRIPTION = "次の飲み会に持っていく一本を、カテゴリから選べます。";

export function hasRealStill(drink: Drink): boolean {
  return drink.stillUrl !== "" && !FALLBACK_STILL.test(drink.stillUrl);
}

export function isAmazonProduct(url: string): boolean {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    return (host === "amazon.co.jp" || host === "www.amazon.co.jp") && AMAZON_PRODUCT.test(parsed.pathname);
  } catch {
    return false;
  }
}

export function isRakutenProduct(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.toLowerCase() !== "item.rakuten.co.jp") {
      return false;
    }
    return parsed.pathname.split("/").filter(Boolean).length >= 2;
  } catch {
    return false;
  }
}

function hostMatches(host: string, domain: string): boolean {
  return host === domain || host.endsWith(`.${domain}`);
}

function shopFromHost(host: string): KnownShop | undefined {
  const name = host.toLowerCase();
  if (hostMatches(name, "askul.co.jp")) {
    return "askul";
  }
  if (hostMatches(name, "rakuten.co.jp")) {
    return "rakuten";
  }
  if (hostMatches(name, "shopping.yahoo.co.jp")) {
    return "yahoo";
  }
  if (hostMatches(name, "yodobashi.com")) {
    return "yodobashi";
  }
  if (hostMatches(name, "monotaro.com")) {
    return "monotaro";
  }
  if (hostMatches(name, "tanomail.com")) {
    return "tanomail";
  }
  if (hostMatches(name, "yamada-denkiweb.com")) {
    return "yamada";
  }
  return undefined;
}

/** Visible label for その他URL. Known shops get their name; everything else stays generic. */
export function otherStoreText(url: string): string {
  try {
    const shop = shopFromHost(new URL(url).hostname);
    if (!shop) {
      return "通販サイト";
    }
    switch (shop) {
      case "askul":
        return "アスクル";
      case "rakuten":
        return "楽天";
      case "yahoo":
        return "ヤフー";
      case "yodobashi":
        return "ヨドバシ";
      case "monotaro":
        return "モノタロウ";
      case "tanomail":
        return "たのめーる";
      case "yamada":
        return "ヤマダ";
      default: {
        const exhaustive: never = shop;
        return exhaustive;
      }
    }
  } catch {
    return "通販サイト";
  }
}

/** Code points, matching the title and description length check. */
export function textLength(value: string): number {
  return [...value].length;
}

/** `titleName` when it is set, otherwise the full product name (volume included). */
export function preferredTitleStem(drink: Pick<Drink, "name" | "titleName">): string {
  const custom = drink.titleName.trim();
  return custom || drink.name;
}

const titleStemBySlug = new Map<string, string>();

/**
 * Stem of `<title>`, before the layout template adds `｜STYLISH!`.
 * A set `titleName` is used as written. Volume is never stripped.
 * If that stem would be shared, the full product name is kept so a volume in the name
 * still distinguishes the drinks. If the full names are the same too, the category stays
 * in the stem — that is the only remaining difference already on the row.
 */
export function resolveTitleStems(drinks: readonly Drink[]): Map<string, string> {
  const stems = new Map<string, string>();
  for (const drink of drinks) {
    stems.set(drink.slug, preferredTitleStem(drink));
  }
  const counts = () => {
    const tally = new Map<string, number>();
    for (const stem of stems.values()) {
      tally.set(stem, (tally.get(stem) ?? 0) + 1);
    }
    return tally;
  };
  let tally = counts();
  for (const drink of drinks) {
    const stem = stems.get(drink.slug) ?? drink.name;
    if ((tally.get(stem) ?? 0) <= 1) continue;
    if (drink.name !== stem) stems.set(drink.slug, drink.name);
  }
  tally = counts();
  for (const drink of drinks) {
    const stem = stems.get(drink.slug) ?? drink.name;
    if ((tally.get(stem) ?? 0) <= 1) continue;
    stems.set(drink.slug, `${drink.name}｜${drink.category}`);
  }
  return stems;
}

function indexTitleStems(drinks: readonly Drink[]): void {
  titleStemBySlug.clear();
  for (const [slug, stem] of resolveTitleStems(drinks)) {
    titleStemBySlug.set(slug, stem);
  }
}

/** Document title before the site-name template. */
export function drinkTitle(drink: Drink): string {
  return titleStemBySlug.get(drink.slug) ?? preferredTitleStem(drink);
}

const DESCRIPTION_FLOOR = 80;
const DESCRIPTION_MAX = 120;

/** Longest first, so ペットボトル is not also counted as ボトル. */
const CONTAINERS = ["ペットボトル", "紙パック", "ガラス瓶", "ビー玉瓶", "ボトル缶", "紙カップ", "カップ", "ボトル", "缶", "瓶"] as const;

const INTENSIFIERS = ["すっぽり", "ぴったり", "ちょうど"] as const;

function sentenceAt(value: string, index: number): string {
  let rest = value.trim();
  for (let cursor = 0; cursor < index; cursor += 1) {
    const end = rest.indexOf("。");
    if (end === -1) return "";
    rest = rest.slice(end + 1).trim();
  }
  if (!rest) return "";
  const end = rest.indexOf("。");
  if (end === -1) return rest;
  return rest.slice(0, end + 1);
}

/** Keep the longest prefix of whole sentences that fits, and never cut before a `。`. */
function clipAtSentence(value: string, max: number): string {
  if (textLength(value) <= max) return value;
  const chars = [...value];
  let end = -1;
  const limit = Math.min(chars.length, max);
  for (let index = 0; index < limit; index += 1) {
    if (chars[index] === "。") end = index;
  }
  if (end === -1) return value;
  return chars.slice(0, end + 1).join("");
}

function volumesIn(value: string): string[] {
  return value.match(/\d+(?:\.\d+)?(?:ml|mL|ML|kg|g|L)/g) ?? [];
}

/** `500ml` is not already written when it only occurs inside `1500ml`. */
function hasVolume(description: string, volume: string): boolean {
  const escaped = volume.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|[^0-9])${escaped}`).test(description);
}

function containerTokens(value: string): string[] {
  const found: string[] = [];
  let rest = value;
  for (const word of CONTAINERS) {
    if (!rest.includes(word)) continue;
    found.push(word);
    rest = rest.split(word).join("");
  }
  return found;
}

function foldSizeWords(value: string): string {
  return value.replace(/小ぶりな|小ぶり|小さな|小さい|小さめ|大きな|大きい|大きめ|低め|低い|高め|高い/g, (word) => {
    if (word.startsWith("小")) return "小";
    if (word.startsWith("大")) return "大";
    if (word.startsWith("低")) return "低";
    if (word.startsWith("高")) return "高";
    return word;
  });
}

function normalizeSentence(value: string): string {
  return foldSizeWords(value.replace(/[。、\s]/g, ""));
}

/**
 * True when `sentence` repeats a point already in `description`.
 * Same sentence after folding 小さな/小ぶり, 大きな, 低い/低め, 高い/高め.
 * Or the words before a trailing です/ます (and の文字 / の表記) are already written.
 * Or its volume or container is already written and almost no other words remain.
 * Or every clause, split on 、, is a volume already written or a phrase already written
 * once すっぽり / ぴったり / ちょうど is removed.
 */
function repeatsDescribedPoint(sentence: string, description: string): boolean {
  const normalized = normalizeSentence(sentence);
  if (!normalized) return true;
  const existing = description
    .split("。")
    .map((part) => normalizeSentence(part))
    .filter((part) => part !== "");
  if (existing.some((part) => part === normalized)) return true;

  const stripped = sentence.replace(/。$/, "").replace(/(?:の文字|の表記)?(?:です|ます)$/, "");
  if (!stripped.includes("、") && [...stripped].length >= 4 && containsPiece(description, stripped)) return true;

  if (onlyKnownSizeOrContainer(sentence, description)) return true;
  return clausesAlreadySaid(sentence, description);
}

function containsPiece(description: string, piece: string): boolean {
  if (/^\d+(?:\.\d+)?(?:ml|mL|ML|kg|g|L)$/.test(piece)) return hasVolume(description, piece);
  return description.includes(piece);
}

function onlyKnownSizeOrContainer(sentence: string, description: string): boolean {
  const volumes = volumesIn(sentence);
  const containers = containerTokens(sentence);
  const known = volumes.some((volume) => hasVolume(description, volume)) || containers.some((word) => description.includes(word));
  if (!known) return false;
  let rest = sentence;
  for (const token of [...volumes, ...CONTAINERS]) rest = rest.split(token).join("");
  rest = rest.replace(/小ぶりな|小ぶり|小さな|小さい|小さめ|大きな|大きい|大きめ|低め|低い|高め|高い/g, "");
  rest = rest.replace(/です|ます|ません|でした|ました/g, "");
  rest = rest.replace(/[。、\sのをにはがともへやで]/g, "");
  return [...rest].length <= 2;
}

function clausesAlreadySaid(sentence: string, description: string): boolean {
  const clauses = sentence
    .split("、")
    .map((clause) => clause.trim())
    .filter((clause) => clause !== "");
  if (clauses.length === 0) return false;
  return clauses.every((clause) => clauseAlreadySaid(clause, description));
}

function clauseAlreadySaid(clause: string, description: string): boolean {
  const volumes = volumesIn(clause);
  if (volumes.some((volume) => !hasVolume(description, volume))) return false;
  let rest = clause.replace(/。$/, "");
  for (const token of [...volumes, ...INTENSIFIERS]) rest = rest.split(token).join("");
  rest = rest.replace(/\s/g, "");
  const substance = rest.replace(/(?:です|ます)$/, "").replace(/[のをにはがともへやで]/g, "");
  if ([...substance].length === 0) return volumes.length > 0;
  if ([...substance].length < 4) return false;
  return description.includes(rest);
}

function baseDescription(name: string, place: string, size: string, look: string): string {
  let text = `${name}。${place}`;
  if (textLength(text) < DESCRIPTION_FLOOR) {
    const sizeSentence = sentenceAt(size, 0);
    if (sizeSentence) text += sizeSentence;
  }
  if (textLength(text) < DESCRIPTION_FLOOR) {
    const lookSentence = sentenceAt(look, 0);
    if (lookSentence) text += lookSentence;
  }
  return clipAtSentence(text, DESCRIPTION_MAX);
}

/**
 * Meta description. Always the full product name, then the whole 場 text.
 * While that is under 80 characters, append the first サイズ sentence, then the first 見た目 sentence.
 * Above 120 characters, drop whole sentences from the end.
 * Still under 80, append the next サイズ sentence, then the next 見た目 sentence,
 * skipping one that repeats a point already written or would pass 120.
 * A description that already reaches 80 is left as it is.
 */
export function drinkDescription(drink: Drink): string {
  const base = baseDescription(drink.name, drink.place, drink.size, drink.look);
  if (textLength(base) >= DESCRIPTION_FLOOR) return base;
  let text = base;
  for (const sentence of [sentenceAt(drink.size, 1), sentenceAt(drink.look, 1)]) {
    if (textLength(text) >= DESCRIPTION_FLOOR) break;
    if (!sentence || sentence.includes("ノンアルです") || repeatsDescribedPoint(sentence, text)) continue;
    if (textLength(text + sentence) > DESCRIPTION_MAX) continue;
    text += sentence;
  }
  return text;
}

function stillOrEmpty(value: string, slug: string): string {
  if (!value || FALLBACK_STILL.test(value)) {
    if (value) {
      console.warn(`[drinks] ${slug}: ignore fallback still`);
    }
    return "";
  }
  if (isHttp(value) || SITE_STILL.test(value)) {
    return value;
  }
  console.warn(`[drinks] ${slug}: ignore 静物URL`);
  return "";
}

function httpOrEmpty(value: string, slug: string, column: string): string {
  if (!value) {
    return "";
  }
  if (!isHttp(value)) {
    console.warn(`[drinks] ${slug}: ignore ${column}`);
    return "";
  }
  return value;
}

function productOrEmpty(value: string, slug: string, column: "AmazonURL" | "楽天URL"): string {
  const url = httpOrEmpty(value, slug, column);
  if (!url) {
    return "";
  }
  let product = false;
  switch (column) {
    case "AmazonURL":
      product = isAmazonProduct(url);
      break;
    case "楽天URL":
      product = isRakutenProduct(url);
      break;
    default: {
      const exhaustive: never = column;
      return exhaustive;
    }
  }
  if (!product) {
    console.warn(`[drinks] ${slug}: ignore ${column} search`);
    return "";
  }
  return url;
}

export function parseDrinks(text: string): Drink[] {
  const source = text.replace(/^\uFEFF/, "");
  const table = parseCsv(source);
  const header = table[0];
  if (!header || header.length !== COLUMNS.length || header.some((cell, index) => cell.trim() !== COLUMNS[index])) {
    throw new Error(`drinks.csv header must be ${COLUMNS.join(",")}`);
  }

  const index = new Map<Column, number>(COLUMNS.map((column, columnIndex) => [column, columnIndex]));
  const cell = (row: string[], column: Column) => (row[index.get(column) ?? -1] ?? "").trim();
  const catalog: Drink[] = [];
  const published = new Set<string>();
  const seen = new Set<string>();

  table.slice(1).forEach((row, rowIndex) => {
    const line = rowIndex + 2;
    const slug = cell(row, "slug");
    const missing = REQUIRED.filter((column) => cell(row, column) === "");
    const reasons = [
      !SLUG.test(slug) ? "slug" : "",
      RESERVED_SLUGS.has(slug) ? "reserved" : "",
      seen.has(slug) ? "duplicate" : "",
      ...missing,
    ].filter((reason) => reason !== "");

    if (reasons.length > 0) {
      console.warn(`[drinks] skip line ${line} (${slug || "no slug"}): ${reasons.join(", ")}`);
      return;
    }

    seen.add(slug);
    catalog.push({
      slug,
      name: cell(row, "品名"),
      category: cell(row, "カテゴリ"),
      stillUrl: stillOrEmpty(cell(row, "静物URL"), slug),
      place: cell(row, "場"),
      look: cell(row, "見た目"),
      size: cell(row, "サイズ"),
      taste: cell(row, "味"),
      officialUrl: httpOrEmpty(cell(row, "公式URL"), slug, "公式URL"),
      amazonUrl: productOrEmpty(cell(row, "AmazonURL"), slug, "AmazonURL"),
      rakutenUrl: productOrEmpty(cell(row, "楽天URL"), slug, "楽天URL"),
      directUrl: httpOrEmpty(cell(row, "直販URL"), slug, "直販URL"),
      otherUrl: httpOrEmpty(cell(row, "その他URL"), slug, "その他URL"),
      generic: cell(row, "定番") === "1",
      vessel: cell(row, "容器"),
      titleName: cell(row, "titleName"),
    });
    if (cell(row, "公開") === "1") {
      published.add(slug);
    }
  });

  if (catalog.length === 0) {
    throw new Error("drinks.csv has no publishable rows");
  }

  indexTitleStems(catalog);
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const drink of catalog) {
    const title = drinkTitle(drink);
    const description = drinkDescription(drink);
    if (titles.has(title)) {
      throw new Error(`duplicate drink title: ${drink.slug}`);
    }
    if (descriptions.has(description)) {
      throw new Error(`duplicate drink description: ${drink.slug}`);
    }
    titles.add(title);
    descriptions.add(description);
  }

  const drinks = catalog.filter((drink) => published.has(drink.slug));
  if (drinks.length === 0) {
    throw new Error("drinks.csv has no public rows");
  }

  console.log(`[drinks] ${drinks.length} pages`);
  return drinks;
}

let cache: Drink[] | null = null;

export function loadDrinks(): Drink[] {
  if (cache) {
    return cache;
  }
  const text = readFileSync(join(process.cwd(), "data", "drinks.csv"), "utf8");
  cache = parseDrinks(text);
  return cache;
}

export function getDrink(slug: string): Drink | undefined {
  return loadDrinks().find((drink) => drink.slug === slug);
}

/** Public drinks for stored slugs. Hidden and unknown slugs are skipped. */
export function drinksFromSlugs(slugs: readonly string[]): Drink[] {
  return slugs.flatMap((slug) => {
    const drink = getDrink(slug);
    return drink ? [drink] : [];
  });
}

/** Canonical label is クラフト・瓶もの. The slash form still groups, so a stray row cannot split the category. */
const CRAFT_BOTTLE_LABELS = new Set(["クラフト・瓶もの", "クラフト／瓶もの"]);

export function categoryKey(category: string): string {
  if (CRAFT_BOTTLE_LABELS.has(category)) {
    return "クラフト・瓶";
  }
  return category;
}

/** One real drink for each category, in the order the office page lists them. */
export const OFFICE_ENTRY_SLUGS = [
  "kimino-yuzu",
  "kagome-grape-100",
  "fujiya-nectar-peach",
  "suntory-oolong-340",
  "kitayama-jabarush",
  "sanpellegrino-aranciata",
] as const;

export function officeEntries(): Drink[] {
  const entries = OFFICE_ENTRY_SLUGS.map((slug) => {
    const drink = getDrink(slug);
    if (!drink) {
      throw new Error(`office entry missing: ${slug}`);
    }
    return drink;
  });
  const keys = entries.map((drink) => categoryKey(drink.category));
  if (new Set(keys).size !== entries.length) {
    throw new Error("office entries must be one drink per category");
  }
  for (const drink of entries) {
    if (isDemoted(drink)) {
      throw new Error(`office entry ${drink.slug} is demoted (${demoteReasons(drink).join(", ")})`);
    }
  }
  return entries;
}

/** Absolute still for Open Graph. Only this drink's own still. Never a fallback or another product. */
export function shareImage(drink: Drink): { url: string; alt: string } | undefined {
  if (!hasRealStill(drink)) {
    return undefined;
  }
  const url = drink.stillUrl.startsWith("/") ? `${SITE_ORIGIN}${drink.stillUrl}` : drink.stillUrl;
  return { url, alt: drink.name };
}

const CATEGORY_IDS: Record<string, string> = {
  "柑橘・炭酸": "citrus",
  "ぶどう・ベリー": "grape",
  "果汁・ネクター": "nectar",
  "茶・ハーブ": "tea",
  "クラフト・瓶": "craft",
  "缶・パーティー向き": "party",
};

/** Categories with their own page at /category/<id>/. All six. */
export const CATEGORY_PAGE_IDS: ReadonlySet<string> = new Set(["citrus", "grape", "nectar", "tea", "craft", "party"]);

/** Every category has its own page. */
export function categoryHref(id: string): string {
  if (!CATEGORY_PAGE_IDS.has(id)) {
    throw new Error(`category ${id} has no page`);
  }
  return `/category/${id}/`;
}

export type DrinkGroup = {
  id: string;
  category: string;
  drinks: Drink[];
};

/** Demoted drinks (data/demote-rule.json) stay listed, but sort to the end of their shelf and never open one. */
function discoveryRank(drink: Drink): number {
  if (isDemoted(drink)) {
    return 3;
  }
  const entry = (OFFICE_ENTRY_SLUGS as readonly string[]).includes(drink.slug);
  if (hasRealStill(drink) && entry) {
    return 0;
  }
  if (hasRealStill(drink)) {
    return 1;
  }
  return 2;
}

/** Categories in office-entry order. Real stills lead each group; rows without a still stay in the list. */
export function drinkGroups(): DrinkGroup[] {
  const drinks = loadDrinks();
  const groups = officeEntries().map((entry) => {
    const key = categoryKey(entry.category);
    const id = CATEGORY_IDS[key];
    if (!id) {
      throw new Error(`no list anchor for ${key}`);
    }
    const members = drinks.filter((drink) => categoryKey(drink.category) === key);
    const ranked = members
      .map((drink, index) => ({ drink, index, rank: discoveryRank(drink) }))
      .sort((a, b) => a.rank - b.rank || a.index - b.index)
      .map((item) => item.drink);
    return { id, category: entry.category, drinks: ranked };
  });
  const listed = groups.reduce((count, group) => count + group.drinks.length, 0);
  if (listed !== drinks.length) {
    throw new Error("drink groups dropped a row");
  }
  return groups;
}

export type CategorySummary = {
  id: string;
  category: string;
  count: number;
  href: string;
};

export function categorySummaries(): CategorySummary[] {
  return drinkGroups().map((group) => ({ id: group.id, category: group.category, count: group.drinks.length, href: categoryHref(group.id) }));
}

export function categoryId(drink: Drink): string {
  return CATEGORY_IDS[categoryKey(drink.category)] ?? "";
}

/** The next `count` drinks after `slug` in `order`, wrapping at the end. Skips `slug`. */
export function relatedWindow(order: readonly Drink[], slug: string, count: number): Drink[] {
  const at = order.findIndex((item) => item.slug === slug);
  if (at < 0 || count < 1) {
    return [];
  }
  const size = order.length;
  const shown = Math.min(count, size - 1);
  const picked: Drink[] = [];
  for (let step = 1; step <= shown; step += 1) {
    const drink = order[(at + step) % size];
    if (drink) {
      picked.push(drink);
    }
  }
  return picked;
}

/** Position in the list, 1-based: the drink's number in the collection. */
export function catalogNumber(drink: Drink): number {
  const order = drinkGroups().flatMap((group) => group.drinks);
  return order.findIndex((item) => item.slug === drink.slug) + 1;
}

/** The drinks either side of this one on its shelf, wrapping at the ends. */
export function shelfNeighbours(drink: Drink): { previous: Drink; next: Drink } | undefined {
  const group = drinkGroups().find((item) => categoryKey(item.category) === categoryKey(drink.category));
  if (!group || group.drinks.length < 2) {
    return undefined;
  }
  const at = group.drinks.findIndex((item) => item.slug === drink.slug);
  const size = group.drinks.length;
  const previous = group.drinks[(at - 1 + size) % size];
  const next = group.drinks[(at + 1) % size];
  if (!previous || !next) {
    return undefined;
  }
  return { previous, next };
}

export type Season = "spring" | "summer" | "autumn" | "winter";

type SeasonSpec = { label: string; line: string; keywords: readonly string[]; exclude?: readonly string[] };

const SEASONS: Record<Season, SeasonSpec> = {
  spring: {
    label: "春のおすすめ",
    line: "春の集まりには、いちご、白桃、さくらがおすすめです。",
    keywords: ["さくら", "桜", "いちご", "苺", "白桃", "甘夏", "はっさく"],
  },
  summer: {
    label: "夏のおすすめ",
    line: "暑い日は、レモン、ライム、ラムネなど、よく冷えた炭酸だと安心です。",
    keywords: ["レモン", "ライム", "ミント", "すいか", "スイカ", "ラムネ", "トニック", "パイン", "マンゴー"],
  },
  autumn: {
    label: "秋のおすすめ",
    line: "秋は、ぶどう、梨、りんごが中心で、ほうじ茶を一本混ぜます。",
    keywords: ["ぶどう", "葡萄", "グレープ", "巨峰", "梨", "りんご", "林檎", "アップル", "柿", "ほうじ", "甲州", "シャルドネ"],
    exclude: ["グレープフルーツ", "パイナップル"],
  },
  winter: {
    label: "冬のおすすめ",
    line: "寒い日は、ゆず、みかん、生姜、紅茶がおすすめです。",
    keywords: ["みかん", "蜜柑", "ゆず", "柚子", "YUZU", "生姜", "しょうが", "ジンジャー", "紅茶"],
  },
};

export function seasonOf(date: Date): Season {
  const month = Number(new Intl.DateTimeFormat("en-US", { month: "numeric", timeZone: "Asia/Tokyo" }).format(date));
  if (month >= 3 && month <= 5) {
    return "spring";
  }
  if (month >= 6 && month <= 8) {
    return "summer";
  }
  if (month >= 9 && month <= 11) {
    return "autumn";
  }
  return "winter";
}

/** Drinks whose names carry the season, taken in turn from each shelf so one category cannot fill the table. */
export function seasonalPicks(season: Season, count: number): { label: string; line: string; drinks: Drink[] } {
  const spec = SEASONS[season];
  const shelves = drinkGroups().map((group) =>
    group.drinks.filter(
      (drink) =>
        hasRealStill(drink) &&
        !isDemoted(drink) &&
        spec.keywords.some((keyword) => drink.name.includes(keyword)) &&
        !(spec.exclude ?? []).some((word) => drink.name.includes(word)),
    ),
  );
  const drinks: Drink[] = [];
  for (let round = 0; drinks.length < count && shelves.some((shelf) => shelf.length > round); round += 1) {
    for (const shelf of shelves) {
      const drink = shelf[round];
      if (drink && drinks.length < count) {
        drinks.push(drink);
      }
    }
  }
  return { label: spec.label, line: spec.line, drinks };
}

export function storeRows(drink: Drink): StoreRow[] {
  const rows: StoreRow[] = [];
  if (drink.amazonUrl) {
    rows.push({ label: "Amazon", href: rakutenAffiliateUrl(drink.amazonUrl), text: "Amazon" });
  }
  if (drink.rakutenUrl) {
    rows.push({ label: "楽天", href: rakutenAffiliateUrl(drink.rakutenUrl), text: "楽天" });
  }
  if (drink.directUrl) {
    rows.push({ label: "公式ショップ", href: rakutenAffiliateUrl(drink.directUrl), text: "公式ショップ" });
  }
  if (drink.otherUrl) {
    rows.push({ label: "その他の通販", href: rakutenAffiliateUrl(drink.otherUrl), text: otherStoreText(drink.otherUrl) });
  }
  if (drink.officialUrl) {
    rows.push({ label: "公式", href: rakutenAffiliateUrl(drink.officialUrl), text: "公式サイト" });
  }
  return rows;
}
