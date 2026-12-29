import Link from "next/link";
import textStyles from "../design-system/components/Text/Text.module.css";
import { ExternalPhoto, StillLife, Text } from "@/design-system";
import type { DrinkProducer } from "@/lib/producers";
import { producerPath } from "@/lib/producers";
import styles from "./ProducerNote.module.css";

type ProducerNoteProps = {
  id: string;
  origin: DrinkProducer;
  /** The drink's own still, shown small beside the place name. */
  still?: { src: string; alt: string };
};

/** 産地とつくり手: where this drink comes from, who makes it, and a link to the producer's story page. */
export function ProducerNote({ id, origin, still }: ProducerNoteProps) {
  const { producer } = origin;
  return (
    <div className={styles.block} data-reveal>
      <Text as="h2" id={id} variant="title">
        産地とつくり手
      </Text>
      <div className={styles.card}>
        <div className={styles.head}>
          <div className={styles.headCopy}>
            <p className={styles.place}>
              {(origin.place === producer.place && producer.placeLines ? producer.placeLines : [origin.place]).map((line) => (
                <span key={line} className={styles.placeLine}>
                  {line}
                </span>
              ))}
            </p>
            <p className={styles.maker}>{producer.name}</p>
          </div>
          {still ? (
            <div className={styles.still} aria-hidden="true">
              <StillLife ratio="4:5" radius="sm" fit="plinth">
                <ExternalPhoto src={still.src} alt="" sizes="96px" />
              </StillLife>
            </div>
          ) : null}
        </div>
        {origin.line ? (
          <p className={styles.line}>
            <span className={styles.lineLabel}>この一本</span>
            <span>{origin.line}</span>
          </p>
        ) : null}
        <p className={styles.more}>
          <Link className={textStyles.link} href={producerPath(producer)}>
            {producer.name}のページを見る
          </Link>
        </p>
      </div>
    </div>
  );
}
