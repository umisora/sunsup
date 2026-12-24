// The organiser's shopping list on scene pages, and the click counter's source tag.
import { onRequest as middleware } from "../functions/_middleware.ts";
import { onRequestPost } from "../functions/api/click.ts";
import { getDrink } from "../lib/drinks.ts";
import { SITE_ORIGIN } from "../lib/site-origin.ts";
import { listHeadingText } from "../lib/list-heading.ts";
import { groupDrinks, SCENE_SETS, SCENES, sceneSet } from "../lib/scenes.ts";
import { heroSpecs, servingUnit } from "../lib/servings.ts";
import { bottleCounts, DEFAULT_HEADCOUNT, lineShareUrl, roleUnits, SET_ROLES, setLines, setText, setTotal, type SetCard } from "../lib/shopping-list.ts";

const failures: string[] = [];
function expect(ok: boolean, message: string) {
  if (!ok) {
    failures.push(message);
  }
}

// People per bottle: the catalog's count wins, then 180ml a person; syrups are 割って.
const unit = (name: string, size: string, vessel: string) => servingUnit({ name, size, vessel });
expect(unit("りんご 720ml", "720mlの瓶です。グラスに注いで、三、四人で分けます。", "大瓶")?.people === 3, "a catalog range counts its lower end");
expect(unit("みかん 780ml", "780mlの瓶です。", "大瓶")?.people === 4, "780ml with no count is 4 people at 180ml");
expect(unit("サイダー 250ml", "250mlの瓶です。", "ビン")?.people === 1, "a 250ml bottle is one person's");
expect(unit("お茶 500ml", "500mlのペットボトルです。", "ペットボトル")?.people === 1, "a 500ml PET bottle is one person's");
const syrup = unit("モナン ゆずシロップ 700ml", "700mlの瓶です。炭酸水で割って使います。", "大瓶");
expect(syrup?.dilute === true && syrup.people === 0 && syrup.text === "割って飲む", "a syrup with no count is shown as 割って");
const counted = unit("梅シロップ 500ml", "500mlの瓶です。水で割ると十人前後です。", "ビン");
expect(counted?.dilute === true && counted.people === 10 && counted.text.startsWith("割って"), "a syrup with a catalog count keeps it, marked 割って");
expect(unit("名前だけ", "届くのは24本です。", "ビン") === undefined, "no volume and no count gives no unit");
const apple = getDrink("nfs-apple-720");
expect(
  apple?.size === "720mlの瓶です。グラスに注いで、四、五人で分けます。" && !!apple && heroSpecs(apple).join("|") === "720ml|大きな瓶|4〜5人分",
  `nfs-apple-720 is ${apple ? heroSpecs(apple).join("|") : "missing"} from ${apple?.size}`,
);
const bonenkaiTable = SCENES.find((scene) => scene.slug === "bonenkai")?.countTable;
expect(
  bonenkaiTable?.headcountLabel === "ソフトドリンクで乾杯する人" && bonenkaiTable.breakdown.join("|") === "小さな瓶|大きな瓶|食事用",
  `bonenkai countTable labels ${bonenkaiTable?.breakdown.join("|") ?? "missing"}`,
);

// Bottles per role: 乾杯用 one a person, テーブル用 one big bottle per 5, 食事用 one per 10.
// Each role rounds up on its own (Math.ceil), then the three counts are summed.
expect(DEFAULT_HEADCOUNT === 4, "the set opens for 4 people");
expect(roleUnits("kanpai", 4) === 4 && roleUnits("table", 4) === 1 && roleUnits("meal", 4) === 1, "4 people: 4, 1, 1");
expect(roleUnits("table", 6) === 2 && roleUnits("meal", 6) === 1 && roleUnits("kanpai", 6) === 6, "units round up per role");
// 5 / 10 / 20 / 30 people, per role and total. The bonenkai table prints these rows from bottleCounts.
const expectedByHeadcount = [
  { people: 5, kanpai: 5, table: 1, meal: 1, total: 7 },
  { people: 10, kanpai: 10, table: 2, meal: 1, total: 13 },
  { people: 20, kanpai: 20, table: 4, meal: 2, total: 26 },
  { people: 30, kanpai: 30, table: 6, meal: 3, total: 39 },
] as const;
for (const expected of expectedByHeadcount) {
  const row = bottleCounts(expected.people);
  expect(
    roleUnits("kanpai", expected.people) === expected.kanpai &&
      roleUnits("table", expected.people) === expected.table &&
      roleUnits("meal", expected.people) === expected.meal &&
      row.headcount === expected.people &&
      row.kanpai === expected.kanpai &&
      row.table === expected.table &&
      row.meal === expected.meal &&
      row.total === expected.total &&
      row.kanpai === roleUnits("kanpai", expected.people) &&
      row.table === roleUnits("table", expected.people) &&
      row.meal === roleUnits("meal", expected.people) &&
      row.total === row.kanpai + row.table + row.meal,
    `${expected.people} people: ${row.kanpai}+${row.table}+${row.meal}=${row.total}, expected ${expected.kanpai}+${expected.table}+${expected.meal}=${expected.total}`,
  );
}
const tableRows = expectedByHeadcount.map((expected) => bottleCounts(expected.people));
expect(
  tableRows.map((row) => `${row.headcount}:${row.kanpai}+${row.table}+${row.meal}=${row.total}`).join() ===
    "5:5+1+1=7,10:10+2+1=13,20:20+4+2=26,30:30+6+3=39",
  `bonenkai bottle table ${tableRows.map((row) => `${row.headcount}:${row.kanpai}+${row.table}+${row.meal}=${row.total}`).join()}`,
);
// The table's words live on the scene. Bottle numbers stay in bottleCounts; a scene must not store them.
const countTableScenes = SCENES.flatMap((scene) => (scene.countTable ? [scene.slug] : []));
expect(countTableScenes.join() === "bonenkai,kaisha,kansougeikai", `countTable on ${countTableScenes.join() || "none"}`);
const countCopy: Record<string, { title: string; headingId: string; headcountLabel: string; breakdown: readonly [string, string, string]; note: string }> = {
  bonenkai: {
    title: "何人で何本？ ノンアルの本数早見表",
    headingId: "bonenkai-bottle-counts",
    headcountLabel: "ソフトドリンクで乾杯する人",
    breakdown: ["小さな瓶", "大きな瓶", "食事用"],
    note: "小さな瓶はひとり1本、大きな瓶は5人に1本、食事用は10人に1本（端数は切り上げ）。水やお茶は数に入れていない、STYLISH!の目安です。",
  },
  kaisha: {
    title: "定時後の乾杯、ソフトドリンクは何本？",
    headingId: "kaisha-bottle-counts",
    headcountLabel: "ソフトドリンクで乾杯する人",
    breakdown: ["乾杯の瓶", "大きな瓶", "食事用"],
    note: "乾杯の瓶はひとり1本、大きな瓶は5人に1本、食事用は10人に1本（端数は切り上げ）。STYLISH!の目安です。",
  },
  kansougeikai: {
    title: "全員で乾杯するなら、何本？",
    headingId: "kansougeikai-bottle-counts",
    headcountLabel: "ソフトドリンクで乾杯する人",
    breakdown: ["乾杯の瓶", "大きな瓶", "食事用"],
    note: "乾杯の瓶はひとり1本、大きな瓶は5人に1本、食事用は10人に1本（端数は切り上げ）。主役に渡す一本は、別に足してください。STYLISH!の目安です。",
  },
};
for (const [slug, copy] of Object.entries(countCopy)) {
  const table = SCENES.find((scene) => scene.slug === slug)?.countTable;
  const words = table ? `${table.title}\n${table.headcountLabel}\n${table.breakdown.join("|")}\n${table.note}` : "";
  const storedNumbers = table !== undefined && ["kanpai", "table", "meal", "total", "rows"].some((key) => key in table);
  expect(
    table?.title === copy.title &&
      table.headingId === copy.headingId &&
      table.headcountLabel === copy.headcountLabel &&
      table.breakdown.join("|") === copy.breakdown.join("|") &&
      table.note === copy.note &&
      !storedNumbers,
    `${slug} countTable ${JSON.stringify(table)}`,
  );
  if (slug !== "bonenkai") {
    expect(table?.breakdown[2] === "食事用" && !words.includes("甘さ控えめ") && !words.includes("砂糖なし"), `${slug} third label ${table?.breakdown[2] ?? "missing"}`);
  }
}
expect(roleUnits("kanpai", 0) === 1 && roleUnits("kanpai", 999) === 200, "headcount is kept between 1 and 200");
const card = (role: SetCard["role"], ...slugs: string[]): SetCard => ({
  role,
  reason: "r",
  items: slugs.map((slug) => ({ slug, name: slug, still: `/drinks/${slug}.webp`, size: "", stores: [] })),
});
const cards = [card("kanpai", "a", "a2"), card("table", "b"), card("meal", "c", "c2")];
const lines = setLines(cards, {}, 4);
expect(lines.map((line) => `${line.item.slug}${line.units}`).join() === "a4,b1,c1" && setTotal(lines) === 6, "4 people take 6 bottles of the first picks");
const swapped = setLines(cards, { meal: "c2", kanpai: "nope" }, 4);
expect(swapped.map((line) => line.item.slug).join() === "a,b,c2", "a swap replaces only its role; an unknown pick falls back to the first");
const text = setText("忘年会・新年会のソフトドリンク", 4, lines, `${SITE_ORIGIN}/ba/bonenkai/`);
expect(
  text === `忘年会・新年会のソフトドリンク（4人分）\n・a　4本（乾杯用）\n・b　1本（テーブル用）\n・c　1本（食事用）\n全部で6本\n${SITE_ORIGIN}/ba/bonenkai/`,
  `list text: ${JSON.stringify(text)}`,
);
const share = lineShareUrl(text);
expect(share.startsWith("https://line.me/R/share?text=") && decodeURIComponent(share.split("text=")[1] ?? "") === text, "LINE link carries the list text");

// Every scene has three role cards; 乾杯用 and 食事用 come from the page's own drinks, テーブル用 is a big bottle;
// every listed slug is shown (no silent drop), and store links are plain product links.
const AFFILIATE = /[?&](tag|ascsubtag|linkCode|aff(iliate)?(_?id)?|scid|a8|afid)=/i;
expect(Object.keys(SCENE_SETS).sort().join() === SCENES.map((scene) => scene.slug).sort().join(), "every scene has a set, and no set is orphaned");
for (const scene of SCENES) {
  const set = SCENE_SETS[scene.slug];
  const { title, cards: built } = sceneSet(scene);
  expect(title.endsWith("のソフトドリンク"), `${scene.slug}: list title ${title}`);
  expect(built.map((entry) => entry.role).join() === SET_ROLES.join(), `${scene.slug}: roles ${built.map((entry) => entry.role).join()}`);
  const onPage = new Set(scene.groups.flatMap((group) => groupDrinks(group).map((drink) => drink.slug)));
  for (const entry of built) {
    const slugs = set?.roles[entry.role].slugs ?? [];
    expect(entry.items.length === slugs.length && entry.items.length >= 2, `${scene.slug}/${entry.role}: ${entry.items.length} of ${slugs.length} drinks usable`);
    expect(new Set(slugs).size === slugs.length, `${scene.slug}/${entry.role}: a slug repeats`);
    expect(entry.reason.length > 0 && entry.reason.endsWith("。"), `${scene.slug}/${entry.role}: reason`);
    for (const item of entry.items) {
      if (entry.role === "table") {
        expect(getDrink(item.slug)?.vessel === "大瓶", `${scene.slug}/table: ${item.slug} is not a 大瓶`);
      } else {
        expect(onPage.has(item.slug), `${scene.slug}/${entry.role}: ${item.slug} is not among the page's drinks`);
      }
      expect(item.still.startsWith("/drinks/"), `${scene.slug}/${item.slug}: no still`);
      expect(!item.size || !item.name.includes(item.size), `${scene.slug}/${item.slug}: size ${item.size} repeats the name`);
      expect(item.stores.length > 0, `${scene.slug}/${item.slug}: no store link`);
      for (const store of item.stores) {
        expect(store.kind !== "official", `${scene.slug}/${item.slug}: brand site in the list`);
        expect(!AFFILIATE.test(store.href), `${scene.slug}/${item.slug}: affiliate parameter in ${store.href}`);
      }
    }
  }
}

// The shared heading stays the fallback. Only bonenkai may set listHeading;
// the same guard fails, as it did when nobody set one, if any other scene sets it.
const sharedHeading = listHeadingText(undefined, 3);
expect(
  sharedHeading.heading === "乾杯のソフトドリンクは、この3種類で" && sharedHeading.lead === undefined,
  `shared list heading ${JSON.stringify(sharedHeading)}`,
);
const allowsListHeading = (scene: { slug: string; listHeading?: unknown }) => scene.slug === "bonenkai" || scene.listHeading === undefined;
expect(SCENES.every(allowsListHeading), "listHeading is set on a scene other than bonenkai");
const bonenkaiHeading = listHeadingText(SCENES.find((scene) => scene.slug === "bonenkai")?.listHeading, 3);
expect(
  bonenkaiHeading.heading === "人数を入れて、飲み物の量と買うものを決める" && bonenkaiHeading.lead === undefined,
  `bonenkai list heading ${JSON.stringify(bonenkaiHeading)}`,
);
for (const scene of SCENES) {
  if (scene.slug === "bonenkai") {
    continue;
  }
  const text = listHeadingText(scene.listHeading, 3);
  expect(text.heading === sharedHeading.heading && text.lead === undefined, `${scene.slug} list heading changed`);
}
const withKaishaHeading = SCENES.map((scene) => (scene.slug === "kaisha" ? { ...scene, listHeading: { lines: ["EXTRA"] } } : scene));
expect(!withKaishaHeading.every(allowsListHeading), "a listHeading on kaisha must fail the bonenkai-only guard");
const override = { lines: ["SCENE-HEADING-", "{count}"], lead: "SCENE-LEAD" };
const headed = SCENES.map((scene) => (scene.slug === "bonenkai" ? { ...scene, listHeading: override } : scene));
const changed = headed.filter((scene) => {
  const text = listHeadingText(scene.listHeading, 3);
  return text.heading !== sharedHeading.heading || text.lead !== undefined;
});
expect(
  changed.length === 1 &&
    changed[0]?.slug === "bonenkai" &&
    listHeadingText(changed[0].listHeading, 3).heading === "SCENE-HEADING-3" &&
    listHeadingText(changed[0].listHeading, 3).lead === "SCENE-LEAD",
  `list heading override touched ${changed.map((scene) => scene.slug).join() || "nothing"}`,
);

// /api/click keeps the source, falls back to the old insert before the migration, and drops unknown sources to page.
type Call = { sql: string; values: unknown[] };
function fakeDb(failWithSource: boolean) {
  const calls: Call[] = [];
  return {
    calls,
    prepare(sql: string) {
      return {
        bind(...values: unknown[]) {
          return {
            run: async () => {
              calls.push({ sql, values });
              if (failWithSource && sql.includes("source")) {
                throw new Error("table clicks has no column named source");
              }
              return {};
            },
          };
        },
      };
    },
  };
}
async function post(body: object, failWithSource = false) {
  const db = fakeDb(failWithSource);
  const pending: Promise<unknown>[] = [];
  const request = new Request(`${SITE_ORIGIN}/api/click`, {
    method: "POST",
    headers: { origin: SITE_ORIGIN, "user-agent": "Mozilla/5.0 (iPhone)", "content-type": "text/plain;charset=UTF-8" },
    body: JSON.stringify(body),
  });
  const response = await onRequestPost({ request, env: { METRICS: db }, waitUntil: (promise) => pending.push(promise) });
  await Promise.all(pending);
  return { status: response.status, calls: db.calls };
}
const click = { slug: "kimino-yuzu", kind: "amazon", path: "/ba/bonenkai/" };
const listed = await post({ ...click, source: "list" });
expect(listed.status === 204 && listed.calls.length === 1 && listed.calls[0]?.values[6] === "list", "a list click is stored with source=list");
const junk = await post({ ...click, source: "<script>" });
expect(junk.calls[0]?.values[6] === "page", "an unknown source is stored as page");
const plain = await post(click);
expect(plain.calls[0]?.values[6] === "page", "a click with no source is stored as page");
const before = await post({ ...click, source: "list" }, true);
expect(before.calls.length === 2 && !before.calls[1]?.sql.includes("source"), "before the migration the old insert still counts the click");

// The gift page moved from /ba/nomanai-hito/ to /ba/okurimono/: a 301 on the same host, query kept; other paths pass.
const passed = new Response("next");
for (const [from, to] of [
  [`${SITE_ORIGIN}/ba/nomanai-hito/`, `${SITE_ORIGIN}/ba/okurimono/`],
  [`${SITE_ORIGIN}/ba/nomanai-hito?a=1`, `${SITE_ORIGIN}/ba/okurimono/?a=1`],
  ["https://still-batch-next.sunsup-dv4.pages.dev/ba/nomanai-hito/", "https://still-batch-next.sunsup-dv4.pages.dev/ba/okurimono/"],
  [`${SITE_ORIGIN}/drink/sanpellegrino-limonata-pet/`, `${SITE_ORIGIN}/drink/sanpellegrino-limonata/`],
  [`${SITE_ORIGIN}/drink/sanpellegrino-limonata-pet?a=1`, `${SITE_ORIGIN}/drink/sanpellegrino-limonata/?a=1`],
  ["https://still-batch-next.sunsup-dv4.pages.dev/drink/sanpellegrino-limonata-pet/", "https://still-batch-next.sunsup-dv4.pages.dev/drink/sanpellegrino-limonata/"],
  [`${SITE_ORIGIN}/drink/kirin-namacha-400/`, `${SITE_ORIGIN}/drink/namacha-525/`],
  [`${SITE_ORIGIN}/drink/kirin-namacha-400?a=1`, `${SITE_ORIGIN}/drink/namacha-525/?a=1`],
  [`${SITE_ORIGIN}/drink/pokka-kireto-155/`, `${SITE_ORIGIN}/drink/pokka-kireto-lemon/`],
  [`${SITE_ORIGIN}/drink/pokka-kireto-155?a=1`, `${SITE_ORIGIN}/drink/pokka-kireto-lemon/?a=1`],
  [`${SITE_ORIGIN}/drink/pokka-kireto-wlemon/`, `${SITE_ORIGIN}/drink/pokka-kireto-wlemon-500/`],
  [`${SITE_ORIGIN}/drink/pokka-kireto-wlemon?a=1`, `${SITE_ORIGIN}/drink/pokka-kireto-wlemon-500/?a=1`],
  ["https://sunsup-dv4.pages.dev/about/?q=1", `${SITE_ORIGIN}/about/?q=1`],
]) {
  const response = await middleware({ request: new Request(from), next: async () => passed });
  expect(response.status === 301 && response.headers.get("location") === to, `${from} moves to ${to}, got ${response.status} ${response.headers.get("location")}`);
}
expect((await middleware({ request: new Request(`${SITE_ORIGIN}/ba/okurimono/`), next: async () => passed })) === passed, "/ba/okurimono/ is served as is");
expect((await middleware({ request: new Request(`${SITE_ORIGIN}/drink/sanpellegrino-limonata/`), next: async () => passed })) === passed, "/drink/sanpellegrino-limonata/ is served as is");
expect((await middleware({ request: new Request(`${SITE_ORIGIN}/drink/namacha-525/`), next: async () => passed })) === passed, "/drink/namacha-525/ is served as is");

if (failures.length > 0) {
  console.error(failures.map((message) => `shopping: ${message}`).join("\n"));
  process.exit(1);
}
console.log(`shopping ok: ${SCENES.length} scene list(s), servings, role bottles, bonenkai table, swaps, LINE text, bonenkai-only list heading, click source and the moved-page 301s`);
