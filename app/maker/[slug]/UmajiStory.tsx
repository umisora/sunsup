import Link from "next/link";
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
import { UMAJI_PHOTOS, UMAJI_STORY } from "@/lib/stories/umaji";
import styles from "./UmajiStory.module.css";

type UmajiStoryProps = {
  drinks: readonly Drink[];
  others: readonly Producer[];
};

export function UmajiStory({ drinks, others }: UmajiStoryProps) {
  return (
    <StoryTheme place={UMAJI_STORY.place}>
      <PreloadStoryImage image={UMAJI_PHOTOS.valley} />

      <StoryHero
        eyebrow={UMAJI_STORY.hero.eyebrow}
        title={UMAJI_STORY.hero.title}
        subtitle={UMAJI_STORY.hero.subtitle}
        lead={UMAJI_STORY.hero.lead}
        image={UMAJI_PHOTOS.valley}
        titleId="producer-place"
      />

      <StoryBand tone="paper" label="導入">
        <div className={storyStyles.wrap}>
          <StoryProse paragraphs={UMAJI_STORY.intro} variant="intro" />
        </div>
      </StoryBand>

      <StoryBand tone="deep" labelledBy="umaji-chapter-1" flushTop>
        <StoryFigure image={UMAJI_PHOTOS.senbonyama} layout="full" blendBottom />
        <div className={storyStyles.wrap}>
          <StoryChapterHead
            id="umaji-chapter-1"
            number={UMAJI_STORY.chapter1.number}
            title={UMAJI_STORY.chapter1.title}
          />
          <StoryProse paragraphs={UMAJI_STORY.chapter1.paragraphs} />
          <StoryFactsStrip items={UMAJI_STORY.chapter1.facts} />
        </div>
      </StoryBand>

      <StoryBand tone="tint" labelledBy="umaji-chapter-2">
        <div className={storyStyles.wrap}>
          <StoryChapterHead
            id="umaji-chapter-2"
            number={UMAJI_STORY.chapter2.number}
            title={UMAJI_STORY.chapter2.title}
          />
        </div>
        <StoryFigure image={UMAJI_PHOTOS.terraced} layout="wide" aspectRatio="16 / 10" />
        <div className={storyStyles.wrap}>
          <StoryProse paragraphs={UMAJI_STORY.chapter2.beforeQuote} />
          <StoryQuote
            quote={UMAJI_STORY.chapter2.quote.quote}
            speaker={UMAJI_STORY.chapter2.quote.speaker}
            sourceLabel={UMAJI_STORY.chapter2.quote.sourceLabel}
            sourceHref={UMAJI_STORY.chapter2.quote.sourceHref}
          />
          <StoryProse paragraphs={UMAJI_STORY.chapter2.afterQuote} />
        </div>
      </StoryBand>

      <StoryBand tone="paper" labelledBy="umaji-chapter-3">
        <div className={storyStyles.wrap}>
          <StoryChapterHead
            id="umaji-chapter-3"
            number={UMAJI_STORY.chapter3.number}
            title={UMAJI_STORY.chapter3.title}
          />
        </div>
        <StoryFigure image={UMAJI_PHOTOS.nishikawa} layout="wide" aspectRatio="3 / 2" />
        <div className={storyStyles.wrap}>
          <StoryProse paragraphs={UMAJI_STORY.chapter3.beforeInset} />
        </div>
        <StoryFigure image={UMAJI_PHOTOS.raindrops} layout="inset" aspectRatio="4 / 3" />
        <div className={storyStyles.wrap}>
          <StoryProse paragraphs={UMAJI_STORY.chapter3.afterInset} />
          <SeasonStrip heading={UMAJI_STORY.chapter3.seasonHeading} items={UMAJI_STORY.chapter3.seasons} />
        </div>
      </StoryBand>

      <StoryBand tone="tint" labelledBy="umaji-chapter-4">
        <div className={storyStyles.wrap}>
          <StoryChapterHead
            id="umaji-chapter-4"
            number={UMAJI_STORY.chapter4.number}
            title={UMAJI_STORY.chapter4.title}
          />
          <StoryProse paragraphs={UMAJI_STORY.chapter4.beforeQuote} />
          <StoryQuote
            quote={UMAJI_STORY.chapter4.quote.quote}
            speaker={UMAJI_STORY.chapter4.quote.speaker}
            sourceLabel={UMAJI_STORY.chapter4.quote.sourceLabel}
            sourceHref={UMAJI_STORY.chapter4.quote.sourceHref}
          />
          <div className={storyStyles.spread}>
            <div className={storyStyles.spreadProse}>
              {UMAJI_STORY.chapter4.afterQuote.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <StoryFigure image={UMAJI_PHOTOS.sunlight} layout="inline" aspectRatio="3 / 2" />
          </div>
        </div>
      </StoryBand>

      <StoryBand tone="paper" labelledBy="producer-drinks-title">
        <div className={storyStyles.wide}>
          <StoryChapterHead
            id="producer-drinks-title"
            number={UMAJI_STORY.chapter5.number}
            title={UMAJI_STORY.chapter5.title}
            wide
          />
          <p className={storyStyles.chapterLead}>{UMAJI_STORY.chapter5.lead}</p>
          <DrinkShowcase
            label="馬路村農業協同組合のドリンク"
            columns={3}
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
            sources={UMAJI_STORY.sources}
            photoCredits={UMAJI_STORY.photoCredits}
            derivativeNotice={UMAJI_STORY.derivativeNotice}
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
