// Fails the build unless every published drink is linked as href="/drink/<slug>/"
// from the same-category list on at least one other drink page, and each of those
// lists links at most 8 drinks.
// In focused index scope, an indexable drink page lists other indexable drinks of
// the same category first, and fills with other same-category drinks only when
// fewer than 8 indexable siblings exist. Every indexable drink in a category of
// two or more must also receive a same-category link from another indexable drink
// page, and those inbound counts must differ by at most 1.
// The list is the DrinkShowcase ul (aria-label="同じカテゴリ") in out/drink/<slug>/index.html.
// /drink/shell/ is not a drink page. _next and the manifest are left unread.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const RELATED_LIMIT = 8;

const CRAFT_BOTTLE_LABELS = new Set(["クラフト・瓶もの", "クラフト／瓶もの"]);

/**
 * @param {string} category
 * @returns {string}
 */
export function relatedCategoryKey(category) {
  if (CRAFT_BOTTLE_LABELS.has(category)) {
    return "クラフト・瓶";
  }
  return category;
}

/**
 * @typedef {{
 *   mode: "all" | "focused",
 *   indexable: ReadonlySet<string>,
 *   categoryBySlug: ReadonlyMap<string, string>,
 * }} RelatedScope
 */

/**
 * Same-category lists on one drink page, in document order.
 * Each list is the drink slugs linked from that showcase.
 * @param {string} html
 * @returns {string[][]}
 */
export function relatedLists(html) {
  const showcase = /<ul\b[^>]*\baria-label="同じカテゴリ"[^>]*>([\s\S]*?)<\/ul>/g;
  const drinkHref = /href="\/drink\/([a-z0-9-]+)\/"/g;
  /** @type {string[][]} */
  const lists = [];
  for (const match of html.matchAll(showcase)) {
    lists.push([...(match[1] ?? "").matchAll(drinkHref)].map((link) => link[1] ?? ""));
  }
  return lists;
}

/**
 * @param {{ slug: string, html: string }[]} pages
 * @param {RelatedScope} [scope]
 * @returns {string[]}
 */
export function relatedLinkIssues(pages, scope) {
  /** @type {Map<string, Set<string>>} */
  const inbound = new Map(pages.map((page) => [page.slug, new Set()]));
  /** @type {Map<string, Set<string>>} */
  const inboundFromIndexable = new Map(pages.map((page) => [page.slug, new Set()]));
  /** @type {Map<string, string[]>} */
  const relatedBySlug = new Map();
  /** @type {string[]} */
  const issues = [];

  for (const page of pages) {
    const lists = relatedLists(page.html);
    /** @type {Set<string>} */
    const linked = new Set();
    /** @type {string[]} */
    const ordered = [];
    for (const list of lists) {
      if (list.length > RELATED_LIMIT) {
        issues.push(`${page.slug} links ${list.length} related drinks, over ${RELATED_LIMIT}`);
      }
      for (const slug of list) {
        linked.add(slug);
        if (!ordered.includes(slug)) {
          ordered.push(slug);
        }
      }
    }
    relatedBySlug.set(page.slug, ordered);
    if (linked.size > RELATED_LIMIT) {
      issues.push(`${page.slug} links ${linked.size} related drinks, over ${RELATED_LIMIT}`);
    }
    for (const slug of linked) {
      if (slug === page.slug) {
        continue;
      }
      const sources = inbound.get(slug);
      if (!sources) {
        issues.push(`${page.slug} links /drink/${slug}/, which is not a published drink page`);
        continue;
      }
      sources.add(page.slug);
      if (scope?.mode === "focused" && scope.indexable.has(page.slug)) {
        inboundFromIndexable.get(slug)?.add(page.slug);
      }
    }
  }

  for (const page of pages) {
    const sources = inbound.get(page.slug);
    if (!sources || sources.size === 0) {
      issues.push(`${page.slug} has no inbound link from another drink page`);
    }
  }

  if (scope?.mode === "focused") {
    issues.push(...focusedRelatedIssues(pages, scope, relatedBySlug, inboundFromIndexable));
  }

  return issues;
}

/**
 * @param {{ slug: string, html: string }[]} pages
 * @param {RelatedScope} scope
 * @param {Map<string, string[]>} relatedBySlug
 * @param {Map<string, Set<string>>} inboundFromIndexable
 * @returns {string[]}
 */
function focusedRelatedIssues(pages, scope, relatedBySlug, inboundFromIndexable) {
  /** @type {string[]} */
  const issues = [];
  /** @type {Map<string, string[]>} */
  const indexableByCategory = new Map();

  for (const page of pages) {
    const category = scope.categoryBySlug.get(page.slug);
    if (!category) {
      issues.push(`${page.slug} has no category for the focused related-link check`);
      continue;
    }
    if (!scope.indexable.has(page.slug)) {
      continue;
    }
    const members = indexableByCategory.get(category) ?? [];
    members.push(page.slug);
    indexableByCategory.set(category, members);
  }

  for (const page of pages) {
    if (!scope.indexable.has(page.slug)) {
      continue;
    }
    const category = scope.categoryBySlug.get(page.slug);
    if (!category) {
      continue;
    }
    const related = relatedBySlug.get(page.slug) ?? [];
    const indexableSiblings = (indexableByCategory.get(category) ?? []).filter((slug) => slug !== page.slug);
    let seenNoindex = false;
    for (const slug of related) {
      const targetCategory = scope.categoryBySlug.get(slug);
      if (targetCategory && targetCategory !== category) {
        issues.push(`${page.slug} links ${slug} from another category`);
      }
      if (scope.indexable.has(slug)) {
        if (seenNoindex) {
          issues.push(`${page.slug} lists indexable ${slug} after a noindex drink`);
        }
      } else {
        seenNoindex = true;
      }
    }
    if (indexableSiblings.length >= RELATED_LIMIT) {
      const noindexListed = related.filter((slug) => !scope.indexable.has(slug));
      if (noindexListed.length > 0) {
        issues.push(`${page.slug} lists noindex drinks while ${indexableSiblings.length} indexable siblings exist`);
      }
    } else {
      for (const slug of indexableSiblings) {
        if (!related.includes(slug)) {
          issues.push(`${page.slug} omits indexable sibling ${slug}`);
        }
      }
    }
  }

  for (const [category, members] of indexableByCategory) {
    if (members.length < 2) {
      continue;
    }
    /** @type {number[]} */
    const counts = [];
    for (const slug of members) {
      const sources = inboundFromIndexable.get(slug) ?? new Set();
      const fromPeers = [...sources].filter((source) => source !== slug && scope.indexable.has(source));
      counts.push(fromPeers.length);
      if (fromPeers.length === 0) {
        issues.push(`${slug} has no inbound related link from another indexable drink page`);
      }
    }
    const min = Math.min(...counts);
    const max = Math.max(...counts);
    if (max - min > 1) {
      issues.push(`${category} indexable related inbound counts differ by ${max - min}, over 1`);
    }
  }

  return issues;
}

function showcase(targets) {
  return `<ul aria-label="同じカテゴリ">${targets.map((slug) => `<a href="/drink/${slug}/"></a>`).join("")}</ul>`;
}

/** The checker must reject a drink nobody links, and a list longer than 8. */
export function selfTestRelatedLinks() {
  const covered = relatedLinkIssues([
    { slug: "a", html: showcase(["b"]) },
    { slug: "b", html: showcase(["a"]) },
  ]);
  if (covered.length !== 0) {
    throw new Error(`self-test: a two-drink window should cover both pages: ${covered.join("; ")}`);
  }

  const trailOnly = relatedLinkIssues([
    {
      slug: "a",
      html: `<nav aria-label="前後"><a href="/drink/b/"></a></nav>${showcase(["a"])}`,
    },
    { slug: "b", html: showcase(["b"]) },
  ]);
  if (!trailOnly.some((message) => message.includes("b has no inbound"))) {
    throw new Error(`self-test: a trail link was treated as a related link: ${trailOnly.join("; ")}`);
  }

  const nine = ["b", "c", "d", "e", "f", "g", "h", "i", "j"];
  const over = relatedLinkIssues([
    { slug: "a", html: showcase(nine) },
    ...nine.map((slug) => ({ slug, html: showcase(["a"]) })),
  ]);
  if (!over.some((message) => message.startsWith("a links 9 related"))) {
    throw new Error(`self-test: nine related drinks were accepted: ${over.join("; ")}`);
  }

  const duplicated = relatedLinkIssues([
    { slug: "a", html: `${showcase(["b"])}${showcase(["b"])}` },
    { slug: "b", html: `${showcase(["a"])}${showcase(["a"])}` },
  ]);
  if (duplicated.length !== 0) {
    throw new Error(`self-test: a repeated showcase of one drink was rejected: ${duplicated.join("; ")}`);
  }

  const unpublished = relatedLinkIssues([
    { slug: "a", html: showcase(["missing"]) },
    { slug: "b", html: showcase(["a"]) },
  ]);
  if (!unpublished.some((message) => message.includes("not a published drink page"))) {
    throw new Error(`self-test: a link to an unpublished slug was accepted: ${unpublished.join("; ")}`);
  }

  selfTestFocusedRelatedLinks();
}

/** Focused mode must prefer indexable siblings, keep noindex pages reachable, and ignore the rule in mode all. */
export function selfTestFocusedRelatedLinks() {
  const categoryBySlug = new Map([
    ["a", "citrus"],
    ["b", "citrus"],
    ["c", "citrus"],
    ["n", "citrus"],
    ["m", "citrus"],
  ]);
  const focused = {
    mode: /** @type {const} */ ("focused"),
    indexable: new Set(["a", "b", "c"]),
    categoryBySlug,
  };

  const prefersIndexable = relatedLinkIssues(
    [
      { slug: "a", html: showcase(["b", "c"]) },
      { slug: "b", html: showcase(["c", "a"]) },
      { slug: "c", html: showcase(["a", "b"]) },
      { slug: "n", html: showcase(["m"]) },
      { slug: "m", html: showcase(["n"]) },
    ],
    focused,
  );
  if (prefersIndexable.length !== 0) {
    throw new Error(`self-test: indexable pages linking to indexable siblings were rejected: ${prefersIndexable.join("; ")}`);
  }

  const skippedIndexable = relatedLinkIssues(
    [
      { slug: "a", html: showcase(["n", "m"]) },
      { slug: "b", html: showcase(["a"]) },
      { slug: "c", html: showcase(["a"]) },
      { slug: "n", html: showcase(["c"]) },
      { slug: "m", html: showcase(["n"]) },
    ],
    focused,
  );
  if (!skippedIndexable.some((message) => message.includes("a omits indexable sibling"))) {
    throw new Error(`self-test: an indexable page skipped indexable siblings: ${skippedIndexable.join("; ")}`);
  }
  if (!skippedIndexable.some((message) => message.includes("has no inbound related link from another indexable"))) {
    throw new Error(`self-test: an indexable drink with no indexable inbound link was accepted: ${skippedIndexable.join("; ")}`);
  }

  const nineIndexable = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];
  const noindexBesideMany = relatedLinkIssues(
    [
      { slug: "a", html: showcase(["n"]) },
      ...nineIndexable.slice(1).map((slug, index, rest) => ({
        slug,
        html: showcase([rest[(index + 1) % rest.length] ?? "a", "a"]),
      })),
      { slug: "n", html: showcase(["a"]) },
    ],
    {
      mode: "focused",
      indexable: new Set(nineIndexable),
      categoryBySlug: new Map([...nineIndexable, "n"].map((slug) => [slug, "nectar"])),
    },
  );
  if (!noindexBesideMany.some((message) => message.includes("a lists noindex drinks"))) {
    throw new Error(`self-test: a noindex related drink was accepted beside 8 indexable siblings: ${noindexBesideMany.join("; ")}`);
  }

  const filled = relatedLinkIssues(
    [
      { slug: "a", html: showcase(["b", "n"]) },
      { slug: "b", html: showcase(["a", "n"]) },
      { slug: "n", html: showcase(["a"]) },
    ],
    {
      mode: "focused",
      indexable: new Set(["a", "b"]),
      categoryBySlug: new Map([
        ["a", "tea"],
        ["b", "tea"],
        ["n", "tea"],
      ]),
    },
  );
  if (filled.length !== 0) {
    throw new Error(`self-test: filling with a noindex sibling was rejected: ${filled.join("; ")}`);
  }

  const missedFillTarget = relatedLinkIssues(
    [
      { slug: "a", html: showcase(["n"]) },
      { slug: "b", html: showcase(["a"]) },
      { slug: "n", html: showcase(["a"]) },
    ],
    {
      mode: "focused",
      indexable: new Set(["a", "b"]),
      categoryBySlug: new Map([
        ["a", "tea"],
        ["b", "tea"],
        ["n", "tea"],
      ]),
    },
  );
  if (!missedFillTarget.some((message) => message.includes("a omits indexable sibling b"))) {
    throw new Error(`self-test: an indexable page omitted its only indexable sibling: ${missedFillTarget.join("; ")}`);
  }

  const ten = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
  const tenScope = {
    mode: /** @type {const} */ ("focused"),
    indexable: new Set(ten),
    categoryBySlug: new Map(ten.map((slug) => [slug, "grape"])),
  };
  const even = relatedLinkIssues(
    ten.map((slug, index) => ({
      slug,
      html: showcase(Array.from({ length: RELATED_LIMIT }, (_, step) => ten[(index + step + 1) % ten.length] ?? slug)),
    })),
    tenScope,
  );
  if (even.length !== 0) {
    throw new Error(`self-test: even indexable inbound counts were rejected: ${even.join("; ")}`);
  }

  const skewed = relatedLinkIssues(
    ten.map((slug) => ({
      slug,
      html: showcase(ten.filter((other) => other !== slug).slice(0, RELATED_LIMIT)),
    })),
    tenScope,
  );
  if (!skewed.some((message) => message.includes("inbound counts differ"))) {
    throw new Error(`self-test: skewed indexable inbound counts were accepted: ${skewed.join("; ")}`);
  }

  const allMode = relatedLinkIssues(
    [
      { slug: "a", html: showcase(["n"]) },
      { slug: "n", html: showcase(["a"]) },
    ],
    {
      mode: "all",
      indexable: new Set(["a", "n"]),
      categoryBySlug: new Map([
        ["a", "citrus"],
        ["n", "citrus"],
      ]),
    },
  );
  if (allMode.length !== 0) {
    throw new Error(`self-test: mode all applied the focused related-link rule: ${allMode.join("; ")}`);
  }
}

/**
 * @param {string} text
 * @returns {string[][]}
 */
function parseCsv(text) {
  const rows = [];
  let row = [];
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

/** @returns {RelatedScope} */
export function loadRelatedScope() {
  const raw = JSON.parse(readFileSync(join("data", "index-scope.json"), "utf8"));
  if (raw?.mode !== "all" && raw?.mode !== "focused") {
    throw new Error(`data/index-scope.json: mode must be "all" or "focused"`);
  }
  const table = parseCsv(readFileSync(join("data", "drinks.csv"), "utf8"));
  const header = table[0] ?? [];
  const slugAt = header.indexOf("slug");
  const categoryAt = header.indexOf("カテゴリ");
  const publishedAt = header.indexOf("公開");
  if (slugAt < 0 || categoryAt < 0 || publishedAt < 0) {
    throw new Error("drinks.csv is missing slug, カテゴリ, or 公開");
  }
  /** @type {Map<string, string>} */
  const categoryBySlug = new Map();
  for (const row of table.slice(1)) {
    if ((row[publishedAt] ?? "").trim() !== "1") {
      continue;
    }
    const slug = (row[slugAt] ?? "").trim();
    const category = relatedCategoryKey((row[categoryAt] ?? "").trim());
    if (slug) {
      categoryBySlug.set(slug, category);
    }
  }
  const published = new Set(categoryBySlug.keys());
  const keep = Array.isArray(raw.keep) ? raw.keep.filter((slug) => typeof slug === "string") : [];
  const indexable = raw.mode === "all" ? published : new Set(keep.filter((slug) => published.has(slug)));
  return { mode: raw.mode, indexable, categoryBySlug };
}

function checkExport(root = "out") {
  selfTestRelatedLinks();
  const dir = join(root, "drink");
  if (!existsSync(dir)) {
    console.error(`missing ${dir}`);
    process.exit(1);
  }
  /** @type {{ slug: string, html: string }[]} */
  const pages = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "shell" || entry.name === "_next") {
      continue;
    }
    const file = join(dir, entry.name, "index.html");
    if (!existsSync(file)) {
      continue;
    }
    pages.push({ slug: entry.name, html: readFileSync(file, "utf8") });
  }
  if (pages.length === 0) {
    console.error(`${dir} has no drink pages`);
    process.exit(1);
  }
  const issues = relatedLinkIssues(pages, loadRelatedScope());
  if (issues.length > 0) {
    for (const message of issues.slice(0, 20)) {
      console.error(message);
    }
    if (issues.length > 20) {
      console.error(`…and ${issues.length - 20} more related-link failures`);
    }
    process.exit(1);
  }
  console.log(`related links ok: ${pages.length} drink pages, each linked from another drink page, at most ${RELATED_LIMIT} related`);
}

checkExport();
