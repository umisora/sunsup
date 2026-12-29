import Link from "next/link";
import type { ReactNode } from "react";
import {
  DrinkShowcase,
  PreloadStoryImage,
  SeasonStrip,
  StoryBand,
  StoryChapterHead,
  StoryCredits,
  StoryFactsStrip,
  StoryFigure,
  StoryHero,
  StoryProse,
  StoryQuote,
  StoryTheme,
  TextLink,
  storyStyles,
} from "@/design-system";
import type { Drink } from "@/lib/drinks";
import { producerPath, type Producer } from "@/lib/producers";
import type { MakerStoryData, StoryBlock } from "@/lib/stories";
import styles from "./MakerStory.module.css";

type MakerStoryProps = {
  story: MakerStoryData;
  drinks: readonly Drink[];
  others: readonly Producer[];
};

function assertNever(value: never): never {
  throw new Error(`Unhandled story block: ${JSON.stringify(value)}`);
}

function renderWrappedBlock(block: Exclude<StoryBlock, { kind: "figure" }>, key: string): ReactNode {
  switch (block.kind) {
    case "chapterHead":
      return <StoryChapterHead key={key} id={block.id} number={block.number} title={block.title} kicker={block.kicker} />;
    case "prose":
      return <StoryProse key={key} paragraphs={block.paragraphs} variant={block.variant} />;
    case "quote":
      return (
        <StoryQuote
          key={key}
          quote={block.quote}
          speaker={block.speaker}
          sourceLabel={block.sourceLabel}
          sourceHref={block.sourceHref}
        />
      );
    case "facts":
      return <StoryFactsStrip key={key} items={block.items} label={block.label} />;
    case "seasons":
      return <SeasonStrip key={key} heading={block.heading} items={block.items} />;
    case "spread":
      return (
        <div key={key} className={storyStyles.spread}>
          <div className={storyStyles.spreadProse}>
            {block.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <StoryFigure image={block.image} layout="inline" aspectRatio={block.aspectRatio} />
        </div>
      );
    default:
      return assertNever(block);
  }
}

function renderBandBlocks(blocks: readonly StoryBlock[], bandIndex: number): ReactNode[] {
  const nodes: ReactNode[] = [];
  let wrapped: ReactNode[] = [];
  let wrapIndex = 0;

  const flushWrapped = () => {
    if (wrapped.length === 0) {
      return;
    }
    nodes.push(
      <div key={`b${bandIndex}-w${wrapIndex}`} className={storyStyles.wrap}>
        {wrapped}
      </div>,
    );
    wrapped = [];
    wrapIndex += 1;
  };

  blocks.forEach((block, blockIndex) => {
    const key = `b${bandIndex}-i${blockIndex}`;
    if (block.kind === "figure") {
      flushWrapped();
      nodes.push(
        <StoryFigure
          key={key}
          image={block.image}
          layout={block.layout}
          aspectRatio={block.aspectRatio}
          blendBottom={block.blendBottom}
        />,
      );
    } else {
      wrapped.push(renderWrappedBlock(block, key));
    }
  });

  flushWrapped();
  return nodes;
}

export function MakerStory({ story, drinks, others }: MakerStoryProps) {
  const { drinksChapter } = story;
  return (
    <StoryTheme place={story.place}>
      <PreloadStoryImage image={story.heroImage} />

      <StoryHero
        eyebrow={story.hero.eyebrow}
        title={story.hero.title}
        subtitle={story.hero.subtitle}
        lead={story.hero.lead}
        image={story.heroImage}
        titleId="producer-place"
      />

      {story.bands.map((band, bandIndex) => (
        <StoryBand
          key={band.labelledBy ?? band.label ?? `band-${bandIndex}`}
          tone={band.tone}
          labelledBy={band.labelledBy}
          label={band.label}
          flushTop={band.flushTop}
        >
          {renderBandBlocks(band.blocks, bandIndex)}
        </StoryBand>
      ))}

      <StoryBand tone="paper" labelledBy="producer-drinks-title">
        {drinksChapter.bannerImage ? (
          <StoryFigure
            image={drinksChapter.bannerImage.image}
            layout={drinksChapter.bannerImage.layout}
            aspectRatio={drinksChapter.bannerImage.aspectRatio}
            blendBottom={drinksChapter.bannerImage.blendBottom}
          />
        ) : null}
        <div className={storyStyles.wide}>
          <StoryChapterHead
            id="producer-drinks-title"
            number={drinksChapter.number}
            title={drinksChapter.title}
            wide
          />
          <p className={storyStyles.chapterLead}>{drinksChapter.lead}</p>
          <DrinkShowcase
            label={drinksChapter.showcaseLabel}
            columns={drinksChapter.columns ?? (drinks.length <= 3 ? 3 : 4)}
            stagger={false}
            drinks={drinks.map((drink) => ({
              slug: drink.slug,
              name: drink.name,
              size: drink.size,
              stillUrl: drink.stillUrl,
            }))}
          />
          <div className={styles.chapterActions}>
            <Link href="/drink/" className={styles.chapterBackBtn}>
              <span className={styles.chapterBackIcon} aria-hidden="true">
                <svg viewBox="0 0 24 12">
                  <path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
              <span>ドリンク一覧にもどる</span>
            </Link>
          </div>
        </div>
      </StoryBand>

      <StoryBand tone="paper" divider label="出典・写真クレジット・ほかのつくり手">
        <div className={storyStyles.wrap}>
          <StoryCredits
            sources={story.sources}
            photoCredits={story.photoCredits}
            derivativeNotice={story.derivativeNotice}
          />

          <div className={styles.othersSection} aria-labelledby="producer-others-title">
            <div className={styles.othersHead}>
              <p className={styles.othersEyebrow}>産地とつくり手</p>
              <h2 id="producer-others-title" className={styles.othersTitle}>
                ほかのつくり手
              </h2>
            </div>
            <ul className={styles.othersGrid}>
              {others.map((other) => (
                <li key={other.slug}>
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
          </div>
        </div>
      </StoryBand>
    </StoryTheme>
  );
}
