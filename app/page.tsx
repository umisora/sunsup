import type { Metadata } from "next";
import {
  SITE_NAME,
  Button,
  CategoryIndex,
  ChipList,
  DisplayLines,
  DrinkShowcase,
  Eyebrow,
  FeatureCard,
  FillText,
  Grid,
  JourneyCta,
  Motion,
  Photo,
  Phrase,
  Section,
  SectionHead,
  Stack,
  TableShelf,
  Text,
  Tile,
  TopStories,
  VenueLink,
} from "@/design-system";
import { VisitHero } from "@/design-system/components/VisitHero/VisitHero";
import { TABLE_CAST } from "@/design-system/components/TableArrival/cast";
import { categorySummaries, getDrink, loadDrinks, officeEntries, seasonalPicks, seasonOf } from "@/lib/drinks";
import { SCENES, scenePath, TOP_NEW_YEAR_HERO } from "@/lib/scenes";
import { topStoryShowcase } from "@/lib/stories";
import { DEFAULT_STORY_ID, STORIES, storyById, type Daypart, type Season } from "@/lib/visit";
import { HOME_TITLE, SITE_DESCRIPTION } from "@/design-system/brand";
import { jsonLdText, siteJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/og/stylish.jpg", width: 1200, height: 630, alt: `${SITE_NAME} 飲み会向けのノンアルコール` }],
  },
  twitter: {
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const AXES = [
  { no: "01", title: "場面", line: "次のオフィス飲み会に、このまま持っていけます。", photo: "place", position: "46% 50%" },
  { no: "02", title: "見た目", line: "会議テーブルに置いても、場違いに見えません。", photo: "peak", position: "38% 50%" },
  { no: "03", title: "サイズ", line: "ひとりで飲み切れる量です。", photo: "office", position: "80% 50%" },
  { no: "04", title: "味", line: "果汁と炭酸に、苦みのある一本を混ぜるのがおすすめです。", photo: "detail", position: "28% 62%" },
] as const;

/** Top-page copy for 「迷ったら、カテゴリごとにこの一本。」 only. Drink pages keep catalog size text. */
const OFFICE_PICK_DESCRIPTIONS: Readonly<Record<string, string>> = {
  "kimino-yuzu":
    "250mlの瓶入り。手摘みのゆず果汁に有機きび砂糖を加えた炭酸飲料です。ゆずの香りと酸味を楽しみたい人に。",
  "kagome-grape-100":
    "160gの缶入り。数種類のぶどうを合わせた100％ジュースで、甘い香りとまろやかな味わいが特徴です。果汁をしっかり味わいたい人に。",
  "fujiya-nectar-peach":
    "350gの缶入り。白桃を丸ごと裏ごししたピューレを使っています。とろっとした食感なので、デザートにも出せます。",
  "suntory-oolong-340":
    "340gの缶入り。中国福建省の烏龍茶で、カロリーは0kcalです。甘くない飲みものを選ぶ人のために、ジュースと一緒にどうぞ。",
  "kitayama-jabarush":
    "250mlの瓶入り。和歌山県北山村の柑橘、じゃばらの果汁と皮のエキスを使ったサイダーです。甘さが控えめなので、すっきりした味が好きな人に。",
  "sanpellegrino-aranciata":
    "330mlの缶入り。シチリアとカラブリアのオレンジを使ったイタリアの炭酸飲料です。甘さにほのかな苦味が加わり、細かい泡を楽しめるので、乾杯にも向いています。",
};

const SEASONS: readonly Season[] = ["spring", "summer", "autumn", "winter"];
const DAYPARTS: readonly Daypart[] = ["morning", "afternoon", "evening"];

function assertVisitCatalog(): void {
  if (!storyById(DEFAULT_STORY_ID)) {
    throw new Error("default visit story missing");
  }
  const seen = new Set<string>();
  for (const item of STORIES) {
    if (seen.has(item.id)) {
      throw new Error(`duplicate visit story ${item.id}`);
    }
    seen.add(item.id);
    if (item.slugs.length < 2 || item.slugs.length > 3) {
      throw new Error(`${item.id} needs 2 or 3 drinks`);
    }
    if ([...item.kicker].length > 8 || [...item.lead[0]].length > 80 || [...item.lead[1]].length > 80) {
      throw new Error(`${item.id} copy is too long`);
    }
    if (!item.lead[0].endsWith("。") || !item.lead[1].endsWith("。")) {
      throw new Error(`${item.id} lead is not a sentence`);
    }
    for (const slug of item.slugs) {
      const drink = getDrink(slug);
      const cast = TABLE_CAST[slug];
      if (!drink || !cast) {
        throw new Error(`visit drink missing: ${slug}`);
      }
      if (drink.stillUrl !== cast.src || drink.name !== cast.name) {
        throw new Error(`visit still changed: ${slug}`);
      }
      if (!drink.stillUrl.startsWith("/drinks/") || drink.stillUrl.includes("fallback-")) {
        throw new Error(`visit still invalid: ${slug}`);
      }
      if (drink.generic) {
        throw new Error(`visit fallback is a convenience-store staple: ${slug}`);
      }
    }
  }
  for (const season of SEASONS) {
    for (const daypart of DAYPARTS) {
      const hit = STORIES.some((item) => item.season === season && item.daypart === daypart && !item.weather && !item.region);
      if (!hit) {
        throw new Error(`missing ${season} ${daypart} fallback`);
      }
    }
  }
}

assertVisitCatalog();

export default function HomePage() {
  const total = loadDrinks().length;
  const season = seasonalPicks(seasonOf(new Date()), 8);
  const stories = topStoryShowcase();

  return (
    <Motion>
      {siteJsonLd().map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(data) }} />
      ))}
      <VisitHero
        labelledBy="home-title"
        initialId={DEFAULT_STORY_ID}
        aside={<ChipList tone="frost" label="選び方" items={AXES.map((axis) => axis.title)} intro />}
        title={<DisplayLines id="home-title" variant="tate" lines={["飲み会向けの", "ノンアルコール飲料"]} />}
        newYear={TOP_NEW_YEAR_HERO ?? undefined}
        actions={
          TOP_NEW_YEAR_HERO ? (
            <Button variant="primary" href="/ba/bonenkai/" intro>
              新年会の飲み物を見る
            </Button>
          ) : (
            <JourneyCta to="ba" intro>
              オフィスの飲み会を見る
            </JourneyCta>
          )
        }
        afterHero={<TopStories featured={stories.featured} others={stories.others} />}
      />

      <TableShelf />

      <Section space="lg" labelledBy="season-title">
        <SectionHead id="season-title" eyebrow="季節のおすすめ" glyph={season.label.charAt(0)} title={<Phrase>{season.label}</Phrase>}>
          <Text variant="lead" tone="secondary">
            {season.line}
          </Text>
        </SectionHead>
        <DrinkShowcase
          label={season.label}
          columns={4}
          seasonalCards
          drinks={season.drinks.map((drink) => ({ ...drink, label: drink.category }))}
        />
      </Section>

      <Section space="lg" labelledBy="picks-title">
        <SectionHead
          id="picks-title"
          eyebrow="おすすめ"
          title={
            <>
              <Phrase>迷ったら、</Phrase>
              <Phrase>カテゴリごとにこの一本。</Phrase>
            </>
          }
        />
        <DrinkShowcase
          label="おすすめ6本"
          seasonalCards
          drinks={officeEntries().map((drink) => {
            const description = OFFICE_PICK_DESCRIPTIONS[drink.slug];
            if (!description) {
              throw new Error(`office pick description missing: ${drink.slug}`);
            }
            return { ...drink, size: description, label: drink.category };
          })}
        />
      </Section>

      <Section band space="md" labelledBy="shelves-title">
        <Stack gap={7} align="stretch">
          <Stack gap={4}>
            <Eyebrow tone="inverse">ドリンク</Eyebrow>
            <Text as="h2" id="shelves-title" variant="headline">
              <Phrase>6つのカテゴリから</Phrase>
              <Phrase>選べます。</Phrase>
            </Text>
            <Text variant="body" tone="inverseMuted">
              全{total}本あります。写真があるものから並んでいます。
            </Text>
            <Button variant="inverse" href="/drink/">
              {total}本のドリンク
            </Button>
          </Stack>
          <CategoryIndex categories={categorySummaries()} />
        </Stack>
      </Section>

      <Section labelledBy="entry-title">
        <Stack gap={5}>
          <Eyebrow>オフィスの飲み会</Eyebrow>
          <FillText as="h2" id="entry-title" lines={["定時後に出すなら、", "ここから選べます。"]} />
        </Stack>
      </Section>

      <Section space="md" label="オフィスの飲み会">
        <FeatureCard
          href="/ba/office/"
          media={<Photo name="place" sizes="(min-width: 960px) 720px, calc(100vw - 32px)" />}
          folio="No. 01"
          eyebrow="飲み会"
          title={
            <>
              <Phrase>オフィスの</Phrase>
              <Phrase>オープンな飲み会</Phrase>
            </>
          }
          body="定時後に会議室を囲む飲み会です。ソフトドリンクが好きな人も、仕事が残っている人もいます。"
          action="詳しく見る"
        />
      </Section>

      <Section space="md" label="飲み会">
        <Stack gap={5} align="stretch">
          {[...SCENES].sort((a, b) => (a.slug === "bonenkai" ? -1 : b.slug === "bonenkai" ? 1 : 0)).map((scene) => (
            <VenueLink
              key={scene.slug}
              href={scenePath(scene)}
              media={<Photo name={scene.hero} sizes="(min-width: 768px) 420px, 100vw" position="50% 50%" decorative />}
              eyebrow={scene.eyebrow}
              title={<Phrase>{scene.title}</Phrase>}
              body={scene.backLink}
            />
          ))}
        </Stack>
      </Section>

      <Section labelledBy="choose-title">
        <SectionHead
          id="choose-title"
          eyebrow="選び方"
          title={
            <>
              <Phrase>場面、見た目、</Phrase>
              <Phrase>サイズ、味</Phrase>
            </>
          }
        />
        <Grid as="ol" columns="quarters" offset>
          {AXES.map((axis) => (
            <Tile
              key={axis.no}
              no={axis.no}
              title={axis.title}
              titleAs="p"
              lines={[axis.line]}
              media={<Photo name={axis.photo} sizes="(min-width: 960px) 300px, (min-width: 768px) 45vw, calc(100vw - 40px)" position={axis.position} decorative />}
            />
          ))}
        </Grid>
      </Section>
    </Motion>
  );
}
