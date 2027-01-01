/**
 * Which calendar seasons (data/seasonal-calendar.json ids) a drink belongs to,
 * judged only from text already in the catalog: its name, its category and the
 * ingredients recorded in data/drink-facts.json. Category labels are not used.
 *
 * The keyword lists start from SEASONS in lib/drinks.ts (the office page's
 * seasonal picks) and add the words named for this feature (winter: りんご,
 * ホット; summer: 炭酸). 梅 is added for the ume season. Nothing here is a
 * claim shown to readers; a match only moves a drink forward in its shelf.
 */

export type SeasonMatchInput = {
  name: string;
  category: string;
  ingredients: string;
};

type Rule = {
  keywords: readonly string[];
  exclude?: readonly string[];
};

const WINTER: Rule = {
  keywords: ["みかん", "蜜柑", "ゆず", "柚子", "YUZU", "生姜", "しょうが", "ジンジャー", "紅茶", "りんご", "林檎", "アップル", "RINGO", "ホット"],
  // ジンジャーエール is a mixer the catalog demotes; it is not a winter lean.
  exclude: ["ジンジャーエール", "ジンジャー エール", "ginger ale"],
};

const SPRING: Rule = { keywords: ["さくら", "桜", "いちご", "苺", "白桃", "甘夏", "はっさく"] };

const RULES: Record<string, Rule> = {
  newyear: WINTER,
  winter: WINTER,
  christmas: WINTER,
  ume: { keywords: ["梅", "うめ", "UME"] },
  sakura: SPRING,
  shinryoku: SPRING,
  summer: { keywords: ["レモン", "ライム", "ミント", "すいか", "スイカ", "ラムネ", "トニック", "パイン", "マンゴー", "炭酸"] },
  autumn: {
    keywords: ["ぶどう", "葡萄", "グレープ", "巨峰", "梨", "りんご", "林檎", "アップル", "RINGO", "柿", "ほうじ", "甲州", "シャルドネ"],
    exclude: ["グレープフルーツ", "パイナップル"],
  },
};

export const MATCHED_SEASON_IDS = Object.keys(RULES);

function splitIngredients(text: string): { name: string; inner: string }[] {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (const ch of text) {
    if (ch === "(" || ch === "（") depth += 1;
    if (ch === ")" || ch === "）") depth = Math.max(0, depth - 1);
    if ((ch === "、" || ch === "," || ch === "，") && depth === 0) {
      parts.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  parts.push(current);
  return parts
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const open = part.search(/[（(]/);
      if (open < 0) return { name: part, inner: "" };
      const close = Math.max(part.lastIndexOf(")"), part.lastIndexOf("）"));
      return { name: part.slice(0, open).trim(), inner: close > open ? part.slice(open + 1, close) : "" };
    });
}

const INGREDIENT_GROUPS = new Set(["果実", "果汁", "濃縮果汁", "野菜", "濃縮野菜"]);

/** The first listed main ingredient, expanding generic fruit/vegetable groups; additives and allergen notes are ignored. */
export function leadingIngredients(ingredients: string, limit = 1): string {
  const main = ingredients.split(/[／/]/)[0] ?? "";
  const result: string[] = [];
  const collect = (text: string) => {
    for (const item of splitIngredients(text)) {
      if (result.length >= limit) return;
      if (INGREDIENT_GROUPS.has(item.name) && item.inner) collect(item.inner);
      else result.push(item.name);
    }
  };
  collect(main);
  return result.join(" ");
}

function hits(text: string, rule: Rule): boolean {
  let cleaned = text.split("パインアップル").join(" ");
  for (const word of rule.exclude ?? []) {
    cleaned = cleaned.split(word).join(" ");
  }
  const lower = cleaned.toLowerCase();
  return rule.keywords.some((keyword) => lower.includes(keyword.toLowerCase()));
}

export function seasonsForDrink(input: SeasonMatchInput): string[] {
  // Category names such as 柑橘・炭酸 describe the shelf, not the drink, so only name and ingredients are matched.
  // Only the first main ingredient counts. Sugar names that contain ぶどう are removed before matching.
  const ingredients = leadingIngredients(input.ingredients).replace(/果糖ぶどう糖液糖|ぶどう糖果糖液糖|ぶどう糖/g, " ");
  const text = [input.name, ingredients].join(" ");
  return MATCHED_SEASON_IDS.filter((id) => {
    const rule = RULES[id];
    return rule ? hits(text, rule) : false;
  });
}
