import { CATEGORY_PAGES, categoryPagePath } from "./categories";
import { loadDrinks, SITE_ORIGIN } from "./drinks";
import { drinkNoindex } from "./index-scope";
import { OFFICE_PATH } from "./office-page";
import { SCENES, scenePath } from "./scenes";
import { PRODUCERS, producerPath } from "./producers";
import { publishedTags } from "./tags";

export { SITE_ORIGIN };

/** Home, about, the drink index, /ba/ scene pages, and /maker/ producer pages. */
export function sitemapScenePaths(): string[] {
  return ["/", OFFICE_PATH, ...SCENES.map(scenePath), ...PRODUCERS.map(producerPath), "/about/", "/drink/"];
}

/** Category pages and published tag pages. */
export function sitemapCategoryPaths(): string[] {
  return [...CATEGORY_PAGES.map(categoryPagePath), ...publishedTags().map((tag) => tag.path)];
}

/**
 * Trailing-slash paths in the same order as the old single sitemap.
 * /drink/shell/ is an empty template, so it is not listed.
 */
export function sitemapPagePaths(): string[] {
  return [...sitemapScenePaths(), ...sitemapCategoryPaths()];
}

/** Public drink pages that stay indexable, catalog order. */
export function sitemapDrinkPaths(): string[] {
  return loadDrinks()
    .filter((drink) => !drinkNoindex(drink.slug))
    .map((drink) => `/drink/${drink.slug}/`);
}
