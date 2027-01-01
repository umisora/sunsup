import type { Metadata } from "next";
import { CategoryNav, Motion, PageIntro, Phrase, Photo, Section, ShelfHead, SITE_NAME, Stack, TableShelf, Text, TextLink, VenueLink } from "@/design-system";
import { categoryHref, DRINK_INDEX_DESCRIPTION, DRINK_INDEX_TITLE, drinkGroups, SITE_ORIGIN } from "@/lib/drinks";
import { SCENES, scenePath } from "@/lib/scenes";
import { publishedTags } from "@/lib/tags";
import { drinkItemList, jsonLdText, pageJsonLd } from "@/lib/jsonld";
import { DrinkIndexShelf } from "./DrinkIndexShelf";
import { RecentDrinksRow } from "./RecentDrinksRow";
import { DrinkListTracker } from "./DrinkListTracker";

export const metadata: Metadata = {
  title: DRINK_INDEX_TITLE,
  description: DRINK_INDEX_DESCRIPTION,
  alternates: { canonical: "/drink/" },
  openGraph: {
    title: `${DRINK_INDEX_TITLE}｜${SITE_NAME}`,
    description: DRINK_INDEX_DESCRIPTION,
    url: "/drink/",
    siteName: SITE_NAME,
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/og/stylish.jpg", width: 1200, height: 630, alt: `${SITE_NAME} ${DRINK_INDEX_TITLE}` }],
  },
};

export default function DrinkIndexPage() {
  const groups = drinkGroups();
  const categories = groups.map((group) => ({ id: group.id, category: group.category, count: group.drinks.length, href: categoryHref(group.id) }));
  const total = categories.reduce((sum, item) => sum + item.count, 0);
  const listed = groups.flatMap((group) => group.drinks);

  const jsonLd = [
    ...pageJsonLd("/drink/", DRINK_INDEX_TITLE, DRINK_INDEX_DESCRIPTION, `${SITE_ORIGIN}/drink/#drinks`),
    drinkItemList("/drink/", DRINK_INDEX_TITLE, listed),
  ];

  return (
    <>
      {jsonLd.map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(data) }} />
      ))}
      <Motion>
      <PageIntro
        id="list-title"
        compact
        eyebrow="ドリンク"
        title={[DRINK_INDEX_TITLE]}
        lead={DRINK_INDEX_DESCRIPTION}
        sublead={
          <>
            {`全${total}本を、6つのカテゴリに分けています。`}
            {publishedTags().map((tag) => (
              <span key={tag.path}>
                <br />
                <TextLink href={tag.path}>{tag.title}</TextLink>
              </span>
            ))}
          </>
        }
      />
      <CategoryNav categories={categories} total={total} />
      <Section space="md" label="飲み会">
        <Stack gap={5} align="stretch">
          {[...SCENES].sort((a, b) => (a.slug === "bonenkai" ? -1 : b.slug === "bonenkai" ? 1 : 0)).map((scene, index) => (
            <VenueLink
              key={scene.slug}
              href={scenePath(scene)}
              media={<Photo name={scene.hero} sizes="(min-width: 768px) 420px, 100vw" position="50% 50%" decorative priority={index === 0} />}
              eyebrow={scene.eyebrow}
              title={<Phrase>{scene.title}</Phrase>}
              body={scene.backLink}
            />
          ))}
        </Stack>
      </Section>
      <TableShelf />
      <RecentDrinksRow />
      <DrinkListTracker listPage="/drink/" />
      {groups.map((group, index) => (
        <Section key={group.id} id={group.id} space={index === 0 ? "sm" : "md"} labelledBy={`cat-${group.id}`}>
          <ShelfHead id={`cat-${group.id}`} index={index} title={<Phrase>{group.category}</Phrase>} count={group.drinks.length} />
          <Text variant="body">
            容器ごとに分けた<TextLink href={categoryHref(group.id)}>{group.category}のページ</TextLink>もあります。
          </Text>
          <DrinkIndexShelf id={group.id} count={group.drinks.length} />
        </Section>
      ))}
    </Motion>
    </>
  );
}
