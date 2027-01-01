// Slim shelf for /drink/. The page renders it from a client module so the 896 cards
// are not repeated inside the RSC flight payload. Next writes this file while loading
// next.config, before it compiles the page that imports it.
import { readFileSync, writeFileSync } from "node:fs";
import { drinkGroups, hasRealStill, OFFICE_ENTRY_SLUGS } from "../lib/drinks.ts";
import { isDemoted } from "../lib/demote.ts";
import { seasonsForDrink } from "../lib/drink-season-match.ts";

type ShelfDrink = {
  slug: string;
  name: string;
  size: string;
  stillUrl: string;
};

const shelf: Record<string, ShelfDrink[]> = {};
const seen = new Set<string>();

for (const group of drinkGroups()) {
  if (shelf[group.id]) {
    throw new Error(`duplicate drink shelf ${group.id}`);
  }
  shelf[group.id] = group.drinks.map((drink) => {
    if (seen.has(drink.slug)) {
      throw new Error(`drink shelf lists ${drink.slug} twice`);
    }
    seen.add(drink.slug);
    return {
      slug: drink.slug,
      name: drink.name,
      size: drink.size,
      stillUrl: drink.stillUrl,
    };
  });
}

writeFileSync("data/drink-shelf.json", JSON.stringify(shelf));
writeFileSync("data/drink-slugs.json", JSON.stringify([...seen]));
console.log(`[drink-shelf] ${seen.size} drinks in ${Object.keys(shelf).length} shelves`);

// Client-side ordering data for /drink/ and the office drink carousel.
// tier follows discoveryRank: 0 office entry with a real still, 1 real still,
// 2 no real still, 3 demoted. seasons lists the calendar season ids the drink
// matches on its name, category or recorded ingredients.

type OrderDrink = { tier: 0 | 1 | 2 | 3; seasons: string[]; category: string };
const facts = JSON.parse(readFileSync("data/drink-facts.json", "utf8")) as Record<string, { ingredients?: string }>;
const order: Record<string, OrderDrink> = {};
for (const group of drinkGroups()) {
  for (const drink of group.drinks) {
    const tier = isDemoted(drink) ? 3 : hasRealStill(drink) ? ((OFFICE_ENTRY_SLUGS as readonly string[]).includes(drink.slug) ? 0 : 1) : 2;
    order[drink.slug] = {
      tier,
      seasons: seasonsForDrink({ name: drink.name, category: drink.category, ingredients: facts[drink.slug]?.ingredients ?? "" }),
      category: drink.category,
    };
  }
}
writeFileSync("data/drink-order.json", JSON.stringify(order));
console.log(`[drink-order] ${Object.keys(order).length} drinks`);

// Compact pool for the daily 「02 ドリンク」 journey link: real stills, not demoted.
const journeyPool = Object.entries(order)
  .filter(([, info]) => info.tier <= 1)
  .map(([slug, info]) => ({ slug, seasons: info.seasons }));
writeFileSync("data/journey-drinks.json", JSON.stringify(journeyPool));
