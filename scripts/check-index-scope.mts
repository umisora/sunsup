// Fails the build when data/index-scope.json has an invalid mode or a keep slug
// that is not a published drink. Mode "all" and mode "focused" are both valid.
import { drinkNoindex, loadIndexScope, parseIndexScope } from "../lib/index-scope.ts";
import { loadDrinks } from "../lib/drinks.ts";

function selfTest(): void {
  const published = new Set(["keep-me", "drop-me"]);
  parseIndexScope({ mode: "all", keep: ["keep-me"] }, published);
  parseIndexScope({ mode: "focused", keep: ["keep-me"] }, published);
  const rejects = (raw: unknown, publishedSlugs: ReadonlySet<string>, needle: string) => {
    try {
      parseIndexScope(raw, publishedSlugs);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (!message.includes(needle)) {
        throw new Error(`self-test: expected ${needle}, got ${message}`);
      }
      return;
    }
    throw new Error(`self-test: accepted ${JSON.stringify(raw)}`);
  };
  rejects({ mode: "narrow", keep: ["keep-me"] }, published, "mode must be");
  rejects({ mode: "all", keep: ["missing"] }, published, "unknown slug");
  rejects({ mode: "focused", keep: ["keep-me", "keep-me"] }, published, "repeats");
  rejects({ keep: ["keep-me"] }, published, "mode must be");
}

selfTest();

const scope = loadIndexScope();
const drinks = loadDrinks();
const noindex = drinks.filter((drink) => drinkNoindex(drink.slug)).length;
switch (scope.mode) {
  case "all":
    if (noindex !== 0) {
      throw new Error(`mode all marked ${noindex} drinks noindex`);
    }
    break;
  case "focused":
    if (noindex !== drinks.length - scope.keep.length) {
      throw new Error(`mode focused noindex count ${noindex} does not match published ${drinks.length} minus keep ${scope.keep.length}`);
    }
    break;
  default: {
    const exhaustive: never = scope.mode;
    throw new Error(`unhandled mode ${exhaustive}`);
  }
}

console.log(`index scope ok: mode ${scope.mode}, keep ${scope.keep.length}, noindex drinks ${noindex}`);
