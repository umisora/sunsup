// Pilot facts table: data/drink-facts.json is the only source.
// Each slug must be a published drink, every calorie line must become valid
// NutritionInformation, and the built page must show that table and no other drink may.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { drinkFacts, drinkFactSlugs, FACT_LABELS } from "../lib/drink-facts.ts";
import { getDrink } from "../lib/drinks.ts";
import { drinkJsonLd } from "../lib/jsonld.ts";

const failures: string[] = [];

function fail(message: string): void {
  failures.push(message);
}

const LABEL_ORDER = new Map(FACT_LABELS.map((label, index) => [label, index]));

function sourceLink(html: string, href: string): boolean {
  const anchors = html.match(/<a\b[^>]*>出典：メーカー公式ページ<\/a>/g) ?? [];
  return anchors.some((tag) => {
    const rel = /rel="([^"]*)"/.exec(tag)?.[1];
    const hrefAttr = /href="([^"]*)"/.exec(tag)?.[1];
    return rel === "nofollow noopener" && hrefAttr === href;
  });
}

const slugs = drinkFactSlugs();
if (slugs.length === 0) {
  fail("drink-facts.json has no drinks");
}

const seen = new Set<string>();
for (const slug of slugs) {
  if (seen.has(slug)) {
    fail(`${slug} is listed twice`);
  }
  seen.add(slug);
  const drink = getDrink(slug);
  if (!drink) {
    fail(`${slug} is not a published drink`);
    continue;
  }
  const facts = drinkFacts(slug);
  if (!facts) {
    fail(`${slug} does not render a facts table`);
    continue;
  }
  if (!facts.source.startsWith("https://")) {
    fail(`${slug} source is not an https URL`);
  }
  let previous = -1;
  for (const row of facts.rows) {
    const order = LABEL_ORDER.get(row.label);
    if (order === undefined) {
      fail(`${slug} has unexpected row ${row.label}`);
      continue;
    }
    if (order <= previous) {
      fail(`${slug} rows are out of order`);
    }
    previous = order;
    if (row.value.trim() === "" || row.value.includes("不明")) {
      fail(`${slug} row ${row.label} is empty or 「不明」`);
    }
  }
  if (!facts.nutrition) {
    fail(`${slug} calories are not a citable energy value`);
  }
  const nodes = drinkJsonLd(drink) as Array<Record<string, unknown>>;
  const product = nodes.find((item) => item["@type"] === "Product");
  const nutrition = product?.nutrition as Record<string, unknown> | undefined;
  if (!facts.nutrition) {
    continue;
  }
  if (
    nutrition?.["@type"] !== "NutritionInformation" ||
    nutrition.calories !== facts.nutrition.calories ||
    nutrition.servingSize !== facts.nutrition.servingSize
  ) {
    fail(`${slug} Product nutrition does not match the facts table`);
  }

  const htmlPath = join("out", "drink", slug, "index.html");
  if (!existsSync(htmlPath)) {
    fail(`${slug} page was not exported`);
    continue;
  }
  const html = readFileSync(htmlPath, "utf8");
  if (!html.includes("<h2") || !html.includes("原材料とカロリー")) {
    fail(`${slug} page is missing the heading 原材料とカロリー`);
  }
  for (const row of facts.rows) {
    if (!html.includes(`scope="row">${row.label}</th>`) || !html.includes(`>${row.value}</td>`)) {
      fail(`${slug} page is missing ${row.label}: ${row.value}`);
    }
  }
  if (!sourceLink(html, facts.source)) {
    fail(`${slug} page is missing the maker source link`);
  }
  const amount = facts.nutrition.calories.replace(/ kcal$/, "kcal");
  if (!html.includes(amount) || !html.includes(facts.nutrition.servingSize)) {
    fail(`${slug} page does not show the nutrition values used in JSON-LD`);
  }
}

const absent = drinkFacts("kimino-yuzu");
if (absent !== null) {
  fail("kimino-yuzu should not have a facts table");
}
const yuzu = getDrink("kimino-yuzu");
if (yuzu) {
  const nodes = drinkJsonLd(yuzu) as Array<Record<string, unknown>>;
  const product = nodes.find((item) => item["@type"] === "Product");
  if (product && "nutrition" in product) {
    fail("kimino-yuzu Product JSON-LD has nutrition");
  }
}

const drinkDir = join("out", "drink");
if (!existsSync(drinkDir)) {
  fail("facts HTML check needs out/drink from next build");
} else {
  for (const entry of readdirSync(drinkDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) {
      continue;
    }
    const htmlPath = join(drinkDir, entry.name, "index.html");
    if (!existsSync(htmlPath)) {
      continue;
    }
    const html = readFileSync(htmlPath, "utf8");
    const hasTable = html.includes("原材料とカロリー");
    const expected = seen.has(entry.name);
    if (hasTable !== expected) {
      fail(`${entry.name} ${hasTable ? "shows" : "is missing"} 原材料とカロリー`);
    }
  }
}

if (failures.length > 0) {
  for (const message of failures) {
    console.error(`✗ ${message}`);
  }
  console.error(`${failures.length} drink-facts problems`);
  process.exit(1);
}

console.log(`drink facts ok: ${slugs.length} drinks`);
