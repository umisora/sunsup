// Fails the build when the sitemap index is not an exact split of the exported pages
// into scene/top, category+tag, and drink files.
// Run after `next build`. /drink/shell/ is built and stays out of the sitemap, as before.
// In focused index scope, published drinks outside keep stay built and stay out of the sitemap.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { drinkNoindex, loadIndexScope } from "../lib/index-scope.ts";
import { SITE_ORIGIN as ORIGIN } from "../lib/site-origin.ts";
import { drinkContentLastmods } from "./drink-lastmod.mjs";

// The shell is an empty template. trailingSlash also writes out/404/index.html.
// Neither was in the previous sitemap.
const EXCLUDED_ROUTES = new Set(["/drink/shell/", "/404/"]);
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
const originPattern = escapeRegExp(ORIGIN);
const DRINK_LOC = new RegExp(`^${originPattern}/drink/[a-z0-9]+(?:-[a-z0-9]+)*/$`);
const SCENE_LOC = new RegExp(`^${originPattern}/ba/[a-z0-9]+(?:-[a-z0-9]+)*/$`);
const MAKER_LOC = new RegExp(`^${originPattern}/maker/[a-z0-9]+(?:-[a-z0-9]+)*/$`);
const CATEGORY_LOC = new RegExp(`^${originPattern}/(?:category|tag)/[a-z0-9]+(?:-[a-z0-9]+)*/$`);
const TOP_LOCS = new Set([`${ORIGIN}/`, `${ORIGIN}/about/`, `${ORIGIN}/drink/`]);
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());

const failures = [];
const fail = (message) => failures.push(message);

function read(path) {
  return readFileSync(join("out", path), "utf8");
}

function locs(xml) {
  return [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1]);
}

function routesFromExport() {
  const routes = [];
  const walk = (dir, route) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (entry.name === "_next" || entry.name === "drinks" || entry.name === "images" || entry.name === "fonts" || entry.name === "brand" || entry.name === "og") {
          continue;
        }
        walk(join(dir, entry.name), `${route}${entry.name}/`);
      } else if (entry.name === "index.html") {
        routes.push(route);
      }
    }
  };
  walk("out", "/");
  return routes.filter((route) => !EXCLUDED_ROUTES.has(route)).map((route) => `${ORIGIN}${route}`);
}

let indexXml = "";
let scenesXml = "";
let categoriesXml = "";
let drinksXml = "";
try {
  indexXml = read("sitemap.xml");
  scenesXml = read("sitemap-scenes.xml");
  categoriesXml = read("sitemap-categories.xml");
  drinksXml = read("sitemap-drinks.xml");
  if (existsSync(join("out", "sitemap-pages.xml"))) {
    fail("out/sitemap-pages.xml is still published; the index replaced it with sitemap-scenes.xml and sitemap-categories.xml");
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
  for (const message of failures) {
    console.error(`✗ ${message}`);
  }
  process.exit(1);
}

const robots = readFileSync(join("out", "robots.txt"), "utf8");
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) {
  fail("robots.txt Sitemap line is not the sitemap index");
}
if (!indexXml.includes("<sitemapindex") || indexXml.includes("<urlset")) {
  fail("sitemap.xml must be a sitemap index with no urlset");
}
function indexEntries(xml) {
  const blocks = [...xml.matchAll(/<sitemap>([\s\S]*?)<\/sitemap>/g)].map((match) => match[1]);
  return blocks.map((block) => {
    const found = [...block.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1]);
    const lastmods = [...block.matchAll(/<lastmod>([^<]*)<\/lastmod>/g)].map((match) => match[1]);
    if (found.length !== 1) {
      fail(`sitemap index entry has ${found.length} locs`);
    }
    if (lastmods.length > 1) {
      fail(`sitemap index entry has ${lastmods.length} lastmods`);
    }
    const lastmod = lastmods[0] ?? null;
    if (lastmod != null && (!DAY.test(lastmod) || lastmod > today)) {
      fail(`sitemap index lastmod ${lastmod} is not a YYYY-MM-DD on or before ${today} (Asia/Tokyo)`);
    }
    return { loc: found[0] ?? "", lastmod };
  });
}
function latestLastmod(entries) {
  const days = entries.map((entry) => entry.lastmod).filter(Boolean);
  if (days.length === 0) {
    return null;
  }
  return days.reduce((latest, day) => (day > latest ? day : latest));
}
const sitemapIndex = indexEntries(indexXml);
const indexLocs = sitemapIndex.map((entry) => entry.loc);
const expectedIndex = [`${ORIGIN}/sitemap-scenes.xml`, `${ORIGIN}/sitemap-categories.xml`, `${ORIGIN}/sitemap-drinks.xml`];
if (indexLocs.join("\n") !== expectedIndex.join("\n")) {
  fail(`sitemap index locs are ${indexLocs.join(", ") || "empty"}`);
}

function entries(xml, file) {
  const blocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
  if (blocks.length === 0) {
    fail(`${file} has no <url>`);
  }
  return blocks.map((block) => {
    const found = [...block.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1]);
    const lastmods = [...block.matchAll(/<lastmod>([^<]*)<\/lastmod>/g)].map((match) => match[1]);
    if (found.length !== 1) {
      fail(`${file} url has ${found.length} locs`);
    }
    if (lastmods.length > 1) {
      fail(`${file} url has ${lastmods.length} lastmods`);
    }
    const loc = found[0] ?? "";
    const lastmod = lastmods[0] ?? null;
    if (lastmod != null && (!DAY.test(lastmod) || lastmod > today)) {
      fail(`${loc} lastmod ${lastmod} is not a YYYY-MM-DD on or before ${today} (Asia/Tokyo)`);
    }
    return { loc, lastmod };
  });
}

const sceneEntries = indexXml ? entries(scenesXml, "sitemap-scenes.xml") : [];
const categoryEntries = indexXml ? entries(categoriesXml, "sitemap-categories.xml") : [];
const drinkEntries = indexXml ? entries(drinksXml, "sitemap-drinks.xml") : [];
for (const [loc, child] of [
  [`${ORIGIN}/sitemap-scenes.xml`, sceneEntries],
  [`${ORIGIN}/sitemap-categories.xml`, categoryEntries],
  [`${ORIGIN}/sitemap-drinks.xml`, drinkEntries],
]) {
  const entry = sitemapIndex.find((item) => item.loc === loc);
  const expected = latestLastmod(child);
  if ((entry?.lastmod ?? null) !== expected) {
    fail(`sitemap index lastmod for ${loc} is ${entry?.lastmod ?? "missing"}, expected ${expected ?? "none"} (latest lastmod in the child sitemap)`);
  }
}
const sceneLocs = sceneEntries.map((entry) => entry.loc);
const categoryLocs = categoryEntries.map((entry) => entry.loc);
const drinkLocs = drinkEntries.map((entry) => entry.loc);
const seen = new Map();
for (const loc of [...sceneLocs, ...categoryLocs, ...drinkLocs]) {
  seen.set(loc, (seen.get(loc) ?? 0) + 1);
}
const duplicates = [...seen.entries()].filter(([, count]) => count > 1).map(([loc]) => loc);
for (const loc of duplicates.slice(0, 20)) {
  fail(`duplicate sitemap url ${loc}`);
}
if (duplicates.length > 20) {
  fail(`…and ${duplicates.length - 20} more duplicate sitemap urls`);
}

function locKind(loc) {
  if (TOP_LOCS.has(loc) || SCENE_LOC.test(loc) || MAKER_LOC.test(loc)) {
    return "scene";
  }
  if (CATEGORY_LOC.test(loc)) {
    return "category";
  }
  if (DRINK_LOC.test(loc)) {
    return "drink";
  }
  return "other";
}

for (const loc of sceneLocs) {
  if (locKind(loc) !== "scene") {
    fail(`sitemap-scenes.xml lists a non-scene url ${loc}`);
  }
  if (!loc.startsWith(`${ORIGIN}/`) || (loc !== `${ORIGIN}/` && !loc.endsWith("/")) || loc.includes("?") || loc.startsWith("http://")) {
    fail(`sitemap-scenes.xml url is not a trailing-slash https URL: ${loc}`);
  }
}
for (const loc of categoryLocs) {
  if (locKind(loc) !== "category") {
    fail(`sitemap-categories.xml lists a non-category url ${loc}`);
  }
  if (!loc.startsWith(`${ORIGIN}/`) || !loc.endsWith("/") || loc.includes("?")) {
    fail(`sitemap-categories.xml url is not a trailing-slash https URL: ${loc}`);
  }
}
for (const loc of drinkLocs) {
  if (locKind(loc) !== "drink") {
    fail(`sitemap-drinks.xml lists a non-drink url ${loc}`);
  }
  if (!loc.startsWith(`${ORIGIN}/`) || !loc.endsWith("/") || loc.includes("?")) {
    fail(`sitemap-drinks.xml url is not a trailing-slash https URL: ${loc}`);
  }
}

function publication() {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  const source = readFileSync("data/drinks.csv", "utf8").replace(/^\uFEFF/, "");
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"') {
        if (source[i + 1] === '"') {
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
      if (char === "\r" && source[i + 1] === "\n") {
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
  const header = (rows[0] ?? []).map((cell) => cell.trim());
  const slugAt = header.indexOf("slug");
  const publishedAt = header.indexOf("公開");
  const hidden = new Set();
  const published = new Set();
  for (const cells of rows.slice(1)) {
    const slug = (cells[slugAt] ?? "").trim();
    if (!slug) {
      continue;
    }
    if ((cells[publishedAt] ?? "").trim() === "1") {
      published.add(slug);
    } else {
      hidden.add(slug);
    }
  }
  return { hidden, published };
}

const { hidden, published } = publication();
let indexScope;
try {
  indexScope = loadIndexScope();
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
  for (const message of failures) {
    console.error(`✗ ${message}`);
  }
  process.exit(1);
}
for (const loc of drinkLocs) {
  const slug = loc.slice(`${ORIGIN}/drink/`.length, -1);
  if (hidden.has(slug) || !published.has(slug)) {
    fail(`sitemap lists a hidden or unpublished drink ${loc}`);
  }
  if (published.has(slug) && drinkNoindex(slug)) {
    fail(`sitemap lists a noindex drink ${loc}`);
  }
}
for (const slug of published) {
  const loc = `${ORIGIN}/drink/${slug}/`;
  if (drinkNoindex(slug)) {
    if (drinkLocs.includes(loc)) {
      fail(`focused sitemap still lists noindex drink ${loc}`);
    }
  } else if (!drinkLocs.includes(loc)) {
    fail(`sitemap is missing indexable drink ${loc}`);
  }
}

const expected = new Set(
  routesFromExport().filter((loc) => {
    if (!loc.startsWith(`${ORIGIN}/drink/`) || loc === `${ORIGIN}/drink/`) {
      return true;
    }
    const slug = loc.slice(`${ORIGIN}/drink/`.length, -1);
    return !published.has(slug) || !drinkNoindex(slug);
  }),
);
const actual = new Set([...sceneLocs, ...categoryLocs, ...drinkLocs]);
const missing = [...expected].filter((loc) => !actual.has(loc)).sort();
const extra = [...actual].filter((loc) => !expected.has(loc)).sort();
for (const loc of missing.slice(0, 20)) {
  fail(`built page missing from sitemaps: ${loc}`);
}
for (const loc of extra.slice(0, 20)) {
  fail(`sitemap url has no built page: ${loc}`);
}
if (missing.length > 20 || extra.length > 20) {
  fail(`…${missing.length} missing, ${extra.length} extra`);
}
if (actual.size !== sceneLocs.length + categoryLocs.length + drinkLocs.length) {
  fail("sitemap union collapsed duplicate urls");
}
if ([...actual].some((loc) => loc.includes("/drink/shell"))) {
  fail("sitemap lists /drink/shell/");
}

const seasonSlugs = new Set(Object.keys(JSON.parse(readFileSync(join("data", "still-seasons.json"), "utf8")).drinks ?? {}));
let shallow = false;
try {
  shallow = execFileSync("git", ["rev-parse", "--is-shallow-repository"], { encoding: "utf8" }).trim() === "true";
} catch {
  shallow = true;
}
const expectedDrinkDays = shallow ? null : drinkContentLastmods();
if (!shallow && !expectedDrinkDays) {
  fail("could not compute drink content lastmods from git history");
} else if (expectedDrinkDays) {
  for (const entry of drinkEntries) {
    const slug = entry.loc.slice(`${ORIGIN}/drink/`.length, -1);
    if (seasonSlugs.has(slug)) {
      if (entry.lastmod != null) {
        fail(`${entry.loc} has lastmod ${entry.lastmod} but its hero still follows the season`);
      }
      continue;
    }
    const expectedDay = expectedDrinkDays.get(slug) ?? null;
    if (entry.lastmod !== expectedDay) {
      fail(`${entry.loc} lastmod is ${entry.lastmod}, expected ${expectedDay} (content changes only; store URLs ignored)`);
    }
  }
}

if (failures.length > 0) {
  for (const message of failures) {
    console.error(`✗ ${message}`);
  }
  process.exit(1);
}

const lastmods = [...scenesXml.matchAll(/<lastmod>/g), ...categoriesXml.matchAll(/<lastmod>/g), ...drinksXml.matchAll(/<lastmod>/g)].length;
console.log(
  `sitemaps ok: ${sceneLocs.length} scenes + ${categoryLocs.length} categories + ${drinkLocs.length} drinks = ${actual.size} urls, lastmod on ${lastmods}, index scope ${indexScope.mode}`,
);
