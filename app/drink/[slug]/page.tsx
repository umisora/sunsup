import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Button,
  DrinkFacts,
  DrinkShowcase,
  DrinkTrail,
  ExternalPhoto,
  PreloadExternal,
  FactList,
  Motion,
  Photo,
  Phrase,
  ProductHero,
  Section,
  SectionHead,
  SeasonStill,
  ShareRow,
  SITE_NAME,
  Stack,
  StillLife,
  StoreDock,
  StoreSlot,
  StoryBanner,
  StoryFloat,
  storeAction,
  TableCard,
  TableShelf,
  TableToggle,
  VenueLink,
} from "@/design-system";
import {
  catalogNumber,
  categoryHref,
  categoryId,
  SITE_ORIGIN,
  drinkDescription,
  drinkTitle,
  categoryKey,
  drinkGroups,
  getDrink,
  loadDrinks,
  relatedWindow,
  shareImage,
  shelfNeighbours,
  storeRows,
  type Drink,
} from "@/lib/drinks";
import { isShopRow, OUT_LINKS_ID, outLinkMap } from "@/lib/out-links";
import { drinkFacts } from "@/lib/drink-facts";
import { drinkCompare, servingGuide } from "@/lib/drink-guide";
import { CompareTableBlock, ServingGuideBlock } from "@/components/DrinkGuide";
import { DrinkDwell } from "./DrinkDwell";
import { producerForDrink } from "@/lib/producers";
import { storyForProducer } from "@/lib/stories";
import { ProducerNote } from "@/components/ProducerNote";
import { drinkNoindex, indexScopeMode } from "@/lib/index-scope";
import { drinkJsonLd, jsonLdText } from "@/lib/jsonld";
import { scenePath, scenesFor } from "@/lib/scenes";
import { heroSpecs } from "@/lib/servings";
import { hasSeasonStills } from "@/lib/still-seasons";
import { tagsForDrink } from "@/lib/tags";
import { seasonOf } from "@/lib/visit";

type DrinkPageProps = {
  params: Promise<{ slug: string }>;
};

const AXES = [
  { key: "place", no: "01", title: "場面" },
  { key: "look", no: "02", title: "見た目" },
  { key: "size", no: "03", title: "サイズ" },
  { key: "taste", no: "04", title: "味" },
] as const;

const RELATED_SHOWN = 8;

function relatedDrinks(order: readonly Drink[], drink: Drink): Drink[] {
  const mode = indexScopeMode();
  switch (mode) {
    case "all":
      return relatedWindow(order, drink.slug, RELATED_SHOWN);
    case "focused":
      return drinkNoindex(drink.slug)
        ? relatedWindow(order, drink.slug, RELATED_SHOWN)
        : relatedWindow(order, drink.slug, RELATED_SHOWN, (item) => !drinkNoindex(item.slug));
    default: {
      const exhaustive: never = mode;
      throw new Error(`unhandled index scope ${exhaustive}`);
    }
  }
}

export const dynamicParams = false;

export function generateStaticParams() {
  return loadDrinks().map((drink) => ({ slug: drink.slug }));
}

export async function generateMetadata({ params }: DrinkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const drink = getDrink(slug);
  if (!drink) {
    return { title: "このページはありません" };
  }
  const title = drinkTitle(drink);
  const description = drinkDescription(drink);
  const image = shareImage(drink);
  return {
    title,
    description,
    alternates: { canonical: `/drink/${drink.slug}/` },
    openGraph: {
      title: `${title}｜${SITE_NAME}`,
      description,
      url: `/drink/${drink.slug}/`,
      siteName: SITE_NAME,
      locale: "ja_JP",
      type: "article",
      ...(image ? { images: [image] } : {}),
    },
    ...(drinkNoindex(drink.slug) ? { robots: "noindex,follow" } : {}),
  };
}

export default async function DrinkPage({ params }: DrinkPageProps) {
  const { slug } = await params;
  const drink = getDrink(slug);
  if (!drink) {
    notFound();
  }

  const rows = storeRows(drink);
  const [primary] = rows;
  const order =
    drinkGroups().find((group) => categoryKey(group.category) === categoryKey(drink.category))?.drinks ?? [];
  const related = relatedDrinks(order, drink);
  const neighbours = shelfNeighbours(drink);
  const shelf = categoryHref(categoryId(drink));
  const tags = tagsForDrink(drink.slug).map((tag) => ({ href: tag.path, label: tag.title }));
  const facts = drinkFacts(drink.slug);
  const producer = producerForDrink(drink.slug);
  const producerStory = producer ? storyForProducer(producer.producer.slug) : null;
  const guide = servingGuide(drink.slug);
  const compare = drinkCompare(drink.slug);
  const folio = `No. ${String(catalogNumber(drink)).padStart(3, "0")} / ${loadDrinks().length}`;
  const still = (priority: boolean) =>
    drink.stillUrl ? (
      <StillLife ratio="1:1" radius="lg" fit="plinth" intro={priority}>
        <ExternalPhoto src={drink.stillUrl} alt={drink.name} priority={priority} sizes={priority ? undefined : "(max-width: 959px) 80vw, 420px"} />
      </StillLife>
    ) : undefined;
  // Drinks with seasonal studio stills open on today's season; the white cutout stays for the close-up card.
  const hero = hasSeasonStills(drink.slug) ? (
    <SeasonStill slug={drink.slug} alt={drink.name} season={seasonOf(new Date())} priority intro />
  ) : (
    still(true)
  );

  // Read by the click beacon to tell which store a link goes to. "<" is escaped so the JSON cannot close the tag.
  const outLinks = JSON.stringify(outLinkMap(drink.slug, rows)).replace(/</g, "\\u003c");

  return (
    <Motion>
      {drinkJsonLd(drink).map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(data) }} />
      ))}
      {rows.length > 0 ? <script type="application/json" id={OUT_LINKS_ID} dangerouslySetInnerHTML={{ __html: outLinks }} /> : null}
      {/* A season still's <img> is eager with fetchPriority high, so React already emits its preload (with the srcset). */}
      {!hasSeasonStills(drink.slug) && drink.stillUrl ? <PreloadExternal src={drink.stillUrl} /> : null}
      <ProductHero
        id="drink-title"
        crumbs={[
          { href: "/drink/", label: "ドリンク一覧" },
          { href: shelf, label: drink.category },
        ]}
        folio={folio}
        title={drink.name}
        meta={drink.size}
        specs={heroSpecs(drink)}
        tags={tags}
        media={hero}
        extra={<TableToggle drink={{ slug: drink.slug, name: drink.name, stillUrl: drink.stillUrl, category: drink.category }} />}
      >
        {rows.length > 0 ? <StoreSlot rows={rows} /> : null}
      </ProductHero>

      <Section space="md" label="このドリンク">
        <FactList
          label="このドリンク"
          facts={AXES.map((axis) => ({ key: axis.key, no: axis.no, title: axis.title, body: drink[axis.key] }))}
        />
      </Section>

      {facts ? (
        <Section space="md" labelledBy="facts-title">
          <DrinkFacts id="facts-title" rows={facts.rows} sourceHref={facts.source} />
        </Section>
      ) : null}

      {producerStory ? (
        <Section space="md" labelledBy="producer-title">
          <StoryBanner
            id="producer-title"
            place={producerStory.slug}
            href={producerStory.href}
            title={producerStory.title}
            buttonLabel={`${producerStory.shortPlace}の話を読む`}
            image={producerStory.heroImage}
          />
        </Section>
      ) : producer ? (
        <Section space="md" labelledBy="producer-title">
          <ProducerNote
            id="producer-title"
            origin={producer}
            still={drink.stillUrl ? { src: drink.stillUrl, alt: drink.name } : undefined}
          />
        </Section>
      ) : null}

      {guide ? (
        <Section space="md" labelledBy="serving-title">
          <ServingGuideBlock id="serving-title" guide={guide} />
        </Section>
      ) : null}

      {compare ? (
        <Section space="md" labelledBy="compare-title">
          <CompareTableBlock id="compare-title" table={compare} />
        </Section>
      ) : null}

      <Section space="md" label="このドリンクの紹介">
        <TableCard
          id="close-title"
          folio={folio}
          category={drink.category}
          name={drink.name}
          media={still(false)}
          actions={
            primary ? (
              <Button variant="inverse" icon="external" href={primary.href} sponsored={isShopRow(primary, rows)}>
                {storeAction(primary)}
              </Button>
            ) : null
          }
          share={<ShareRow tone="inverse" url={`${SITE_ORIGIN}/drink/${drink.slug}/`} text={`${drink.name}｜次の飲み会に。${SITE_NAME}`} />}
        />
      </Section>

      {neighbours ? (
        <Section space="md" label="前後のドリンク">
          <DrinkTrail label={`${drink.category}の前後`} previous={neighbours.previous} next={neighbours.next} />
        </Section>
      ) : null}

      {related.length > 0 ? (
        <Section space="md" labelledBy="related-title">
          <SectionHead id="related-title" eyebrow={drink.category} title={<Phrase>同じカテゴリ</Phrase>} />
          <Stack gap={7} align="stretch">
            <DrinkShowcase label="同じカテゴリ" columns={4} drinks={related} />
            <div>
              <Button variant="secondary" href={shelf}>
                {drink.category}をすべて見る（{order.length}本）
              </Button>
            </div>
          </Stack>
        </Section>
      ) : null}

      {scenesFor(drink.slug).map((scene) => (
        <Section key={scene.slug} space="md" label={scene.short}>
          <VenueLink
            href={scenePath(scene)}
            media={<Photo name={scene.hero} sizes="(min-width: 768px) 420px, 100vw" position="50% 50%" decorative />}
            eyebrow={scene.short}
            title={<Phrase>{scene.title}</Phrase>}
            body={scene.backLink}
          />
        </Section>
      ))}

      <Section space="md" label="オフィスの飲み会">
        <VenueLink
          href="/ba/office/"
          media={<Photo name="place" sizes="(min-width: 768px) 420px, 100vw" position="46% 50%" decorative />}
          eyebrow="オフィスの飲み会"
          title={
            <>
              <Phrase>オフィスの</Phrase>
              <Phrase>オープンな飲み会</Phrase>
            </>
          }
          body="定時後に会議室を囲む飲み会です。おすすめの6本も、こちらにあります。"
        />
      </Section>

      <DrinkDwell slug={drink.slug} />
      <TableShelf exclude={drink.slug} />

      {primary ? (
        <StoreDock name={drink.name} href={primary.href} action={storeAction(primary)} anchorId="store-row" sponsored={isShopRow(primary, rows)} />
      ) : null}

      {producerStory ? (
        <StoryFloat
          place={producerStory.slug}
          href={producerStory.href}
          label={`${producerStory.shortPlace}の話`}
          image={producerStory.heroImage}
        />
      ) : null}
    </Motion>
  );
}
