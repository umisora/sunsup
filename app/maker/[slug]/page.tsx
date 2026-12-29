import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  DrinkShowcase,
  ExternalPhoto,
  Eyebrow,
  Motion,
  Phrase,
  Section,
  SectionHead,
  SITE_NAME,
  StillLife,
  Text,
  TextLink,
} from "@/design-system";
import textStyles from "@/design-system/components/Text/Text.module.css";
import { drinkNoindex } from "@/lib/index-scope";
import { drinkItemList, jsonLdText, routeJsonLd } from "@/lib/jsonld";
import { getDrink, loadDrinks, SITE_ORIGIN, type Drink } from "@/lib/drinks";
import { getProducer, PRODUCERS, producerDrinks, producerPath, type Producer } from "@/lib/producers";
import { storyPageForProducer } from "@/lib/stories";
import { MakerStory } from "./MakerStory";
import styles from "./page.module.css";

type ProducerPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCERS.map((producer) => ({ slug: producer.slug }));
}

export async function generateMetadata({ params }: ProducerPageProps): Promise<Metadata> {
  const producer = getProducer((await params).slug);
  if (!producer) {
    return { title: "このページはありません" };
  }
  const path = producerPath(producer);
  const story = storyPageForProducer(producer.slug);
  const still = getDrink(producer.heroSlugs[0] ?? "")?.stillUrl;
  const ogImages = story
    ? [{ url: story.ogImage.url, width: story.ogImage.width, height: story.ogImage.height, alt: story.ogImage.alt }]
    : still
      ? [{ url: still, alt: producer.name }]
      : [{ url: "/og/stylish.jpg", width: 1200, height: 630, alt: `${SITE_NAME} ${producer.metaTitle}` }];
  return {
    title: producer.metaTitle,
    description: producer.description,
    alternates: { canonical: path },
    openGraph: {
      title: `${producer.metaTitle}｜${SITE_NAME}`,
      description: producer.description,
      url: path,
      siteName: SITE_NAME,
      locale: "ja_JP",
      type: "article",
      images: ogImages,
    },
  };
}

function producerJsonLd(producer: Producer): object[] {
  const path = producerPath(producer);
  const drinks = producerDrinks(producer, loadDrinks(), (slug) => !drinkNoindex(slug));
  return [
    ...routeJsonLd({
      path,
      title: producer.metaTitle,
      description: producer.description,
      mainEntity: `${SITE_ORIGIN}${path}#drinks`,
    }),
    drinkItemList(path, `${producer.name}のドリンク`, drinks),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: producer.metaTitle, item: `${SITE_ORIGIN}${path}` },
      ],
    },
  ];
}

export default async function ProducerPage({ params }: ProducerPageProps) {
  const producer = getProducer((await params).slug);
  if (!producer) {
    notFound();
  }
  const drinks = producerDrinks(producer, loadDrinks(), (slug) => !drinkNoindex(slug));
  const others = PRODUCERS.filter((other) => other.slug !== producer.slug);

  const story = storyPageForProducer(producer.slug);
  if (story) {
    return (
      <Motion>
        {producerJsonLd(producer).map((data, index) => (
          <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(data) }} />
        ))}
        <MakerStory story={story} drinks={drinks} others={others} />
      </Motion>
    );
  }

  const heroes = producer.heroSlugs
    .map(getDrink)
    .filter((drink): drink is Drink => drink !== undefined && Boolean(drink.stillUrl));

  return (
    <Motion>
      {producerJsonLd(producer).map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(data) }} />
      ))}

      <header className={styles.hero} aria-labelledby="producer-place">
        <div className={styles.heroCopy}>
          <Eyebrow intro>産地とつくり手</Eyebrow>
          <h1 id="producer-place" className={styles.place} data-intro data-long={producer.placeLines ? true : undefined}>
            {(producer.placeLines ?? [producer.place]).map((line) => (
              <span key={line} className={styles.placeLine}>
                {line}
              </span>
            ))}
          </h1>
          <p className={styles.maker} data-intro>
            <span className={styles.makerName}>{producer.name}</span>
            {producer.legalName ? <span className={styles.legalName}>{producer.legalName}</span> : null}
          </p>
          <Text variant="lead" intro>
            {producer.lead}
          </Text>
        </div>
        {heroes.length > 0 ? (
          <ul className={styles.heroStills} data-count={heroes.length} aria-label={`${producer.name}のドリンク`}>
            {heroes.map((drink, index) => (
              <li key={drink.slug} className={styles.heroStill}>
                <Link href={`/drink/${drink.slug}/`} className={styles.heroLink}>
                  <StillLife ratio="4:5" radius="md" fit="plinth" intro={index === 0}>
                    <ExternalPhoto
                      src={drink.stillUrl}
                      alt={drink.name}
                      priority={index === 0}
                      sizes="(max-width: 767px) 40vw, 220px"
                    />
                  </StillLife>
                  <span className={styles.heroName}>{drink.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      <Section space="md" labelledBy="producer-story-title">
        <div className={styles.story}>
          <Eyebrow id="producer-story-title">{producer.name}のこと</Eyebrow>
          <div className={styles.storyBody} data-reveal>
            {producer.paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section space="md" labelledBy="producer-drinks-title">
        <SectionHead id="producer-drinks-title" eyebrow={producer.name} title={<Phrase>{producer.name}のドリンク</Phrase>} />
        <DrinkShowcase
          label={`${producer.name}のドリンク`}
          columns={4}
          drinks={drinks.map((drink) => ({
            slug: drink.slug,
            name: drink.name,
            size: drink.size,
            stillUrl: drink.stillUrl,
          }))}
        />
      </Section>

      <Section space="md" labelledBy="producer-sources-title">
        <div className={styles.sources}>
          <Text as="h2" id="producer-sources-title" variant="small" tone="secondary">
            出典
          </Text>
          <ul className={styles.sourceList}>
            {producer.sources.map((source) => (
              <li key={source.href}>
                <a className={textStyles.link} href={source.href} target="_blank" rel={source.shop ? "sponsored nofollow noopener noreferrer" : "nofollow noopener noreferrer"}>
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section space="md" labelledBy="producer-others-title">
        <SectionHead id="producer-others-title" eyebrow="産地とつくり手" title={<Phrase>ほかのつくり手</Phrase>} />
        <ul className={styles.others}>
          {others.map((other) => (
            <li key={other.slug} className={styles.other} data-reveal>
              <Link href={producerPath(other)} className={styles.otherLink}>
                <span className={styles.otherPlace}>{other.place}</span>
                <span className={styles.otherName}>{other.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className={styles.back}>
          <TextLink href="/drink/">ドリンク一覧</TextLink>にもどる
        </p>
      </Section>
    </Motion>
  );
}
