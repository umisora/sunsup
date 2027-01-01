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

function hits(text: string, rule: Rule): boolean {
  let cleaned = text;
  for (const word of rule.exclude ?? []) {
    cleaned = cleaned.split(word).join(" ");
  }
  const lower = cleaned.toLowerCase();
  return rule.keywords.some((keyword) => lower.includes(keyword.toLowerCase()));
}

export function seasonsForDrink(input: SeasonMatchInput): string[] {
  // Category names such as 柑橘・炭酸 describe the shelf, not the drink, so only name and ingredients are matched.
  // Sugar names that contain ぶどう (果糖ぶどう糖液糖, ぶどう糖) are removed before matching.
  const ingredients = input.ingredients.replace(/果糖ぶどう糖液糖|ぶどう糖果糖液糖|ぶどう糖/g, " ");
  const text = [input.name, ingredients].join(" ");
  return MATCHED_SEASON_IDS.filter((id) => {
    const rule = RULES[id];
    return rule ? hits(text, rule) : false;
  });
}
