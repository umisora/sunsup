/**
 * つくり手（生産者・メーカー）ごとのストーリーページ /maker/<slug>/ と、
 * ドリンクページの「産地とつくり手」欄のデータ。
 * 事実は各つくり手の公式ページで確かめたものだけ。出典は sources に残す。
 * 公式の文章は写さず、事実だけを取り出して書き直している。
 */

import type { Drink } from "./drinks";

export type ProducerSource = {
  label: string;
  href: string;
  /** The official shop sells this product at the same URL, so the link is a buy link (rel=sponsored). */
  shop?: boolean;
};

export type Producer = {
  slug: string;
  /** 産地の名前。ページのいちばん上に大きく出す。 */
  place: string;
  /** 産地の名前の改行位置。長い名前が途中で折れないようにする。 */
  placeLines?: readonly string[];
  /** 見出しの下に添える、産地の読みや地域。 */
  placeNote?: string;
  name: string;
  /** 正式名称。name と違うときだけ。 */
  legalName?: string;
  metaTitle: string;
  description: string;
  lead: string;
  paragraphs: readonly string[];
  /** ページ上部に静物を並べるドリンク。 */
  heroSlugs: readonly string[];
  sources: readonly ProducerSource[];
};

export type DrinkOrigin = {
  producer: string;
  /** 産地。つくり手の産地と違うときだけ書く。 */
  place?: string;
  /** そのドリンクならではの一行。公式で確かめられないときは省く。 */
  line?: string;
};

export const PRODUCERS: readonly Producer[] = [
  {
    slug: "ehime-inryo",
    place: "愛媛県",
    name: "えひめ飲料",
    metaTitle: "えひめ飲料と愛媛のみかん｜産地とつくり手",
    description:
      "愛媛県のえひめ飲料を紹介します。「ポンジュース」のふるさとである愛媛で、みかんなどの果実を育てるところから加工まで手がけてきました。愛媛県産みかんのストレート果汁など、えひめ飲料のドリンクも並べています。",
    lead: "太陽と潮風、そして段々畑。",
    paragraphs: [
      "えひめ飲料は、「ポンジュース」のふるさとである愛媛の会社です。みかんや伊予柑を育てるところから、収穫、加工まで。果実にずっと関わってきました。",
      "果汁の加工を始めたのは昭和27年。いまのえひめ飲料になったのは平成15年。",
      "ポン 愛媛みかんストレートは、愛媛県産のうんしゅうみかんだけ。濃縮はしていません。",
    ],
    heroSlugs: ["pom-mikan-straight-780", "pom-harehime-190", "pom-kawachi-190"],
    sources: [
      { label: "えひめ飲料 会社理念", href: "https://www.ehime-inryo.co.jp/company/philosophy.html" },
      { label: "えひめ飲料 ご挨拶", href: "https://www.ehime-inryo.co.jp/company/" },
      { label: "ポン 愛媛みかんストレート", href: "https://www.ehime-inryo.co.jp/products/pure-juice/101350.html" },
    ],
  },
  {
    slug: "kimino",
    place: "日本の果樹園",
    placeLines: ["日本の", "果樹園"],
    name: "KIMINO",
    metaTitle: "KIMINOと日本の果樹園｜産地とつくり手",
    description:
      "KIMINOは、自分たちのことを日本の農家であり、つくり手だと紹介しています。本当に必要なものだけを使う「簡素」という考えと、青森のりんご、和歌山のみかん、山梨の白桃を使ったドリンクを紹介します。",
    lead: "果樹園から、一本へ。",
    paragraphs: [
      "KIMINOは、自分たちのことを「日本の農家であり、つくり手」と紹介しています。大事にしているのは「簡素」。本当に必要なものだけを使う、という考えです。",
      "原料は、自社の畑から。同じ考えを持つ、小さな家族農家からも届きます。収穫は、果実がいちばん実るころを見極めて行います。",
      "産地は果実ごとに違います。りんごは青森県、みかんは和歌山、白桃は山梨県。水は兵庫県の水です。",
    ],
    heroSlugs: ["kimino-ringo", "kimino-yuzu", "kimino-mikan"],
    sources: [
      { label: "KIMINO 私たちについて", href: "https://jp.kimino.com/pages/about" },
      { label: "KIMINO RINGOスパークリングジュース", href: "https://jp.kimino.com/products/ringo-sparkling-juice" },
      { label: "KIMINO MIKANスパークリングジュース", href: "https://jp.kimino.com/products/mikan-sparking-juice", shop: true },
      { label: "KIMINO MOMOスパークリングジュース", href: "https://jp.kimino.com/products/%E3%82%82%E3%82%82-%E3%82%B9%E3%83%91%E3%83%BC%E3%82%AF%E3%83%AA%E3%83%B3%E3%82%B0%E3%82%B8%E3%83%A5%E3%83%BC%E3%82%B9", shop: true },
    ],
  },
  {
    slug: "aoren",
    place: "青森県",
    name: "JAアオレン",
    legalName: "青森県農村工業農業協同組合連合会",
    metaTitle: "JAアオレンと青森のりんご｜産地とつくり手",
    description:
      "JAアオレンは、青森県産の農産物を加工して届ける組織です。青森の生産者が育てたりんごと、独自の「密閉搾り」で搾ったりんごジュース、JAアオレンのドリンクを紹介します。",
    lead: "青森のりんごから。",
    paragraphs: [
      "正式名称は青森県農村工業農業協同組合連合会で、青森県でとれた農産物を加工し、販売しています。",
      "使うのは、青森の生産者が育てたりんご。搾り方は、JAアオレン独自の「密閉搾り」。りんごの持ち味を引き出すための製法です。",
      "りんごジュースは、搾る量も売る量も、国内で最大級です。",
    ],
    heroSlugs: ["aoren-shun-ringo-195", "aoren-kibou-280", "aoren-sansha-sealed-195"],
    sources: [
      { label: "JAアオレン トップページ", href: "https://www.aoren.or.jp/" },
      { label: "JAアオレン 旬の林檎", href: "https://www.aoren.or.jp/products/p001.html" },
    ],
  },
  {
    slug: "ringo-work",
    place: "青森県板柳町",
    placeLines: ["青森県", "板柳町"],
    name: "りんごワーク研究所",
    legalName: "一般財団法人板柳町産業振興公社",
    metaTitle: "りんごワーク研究所と板柳町のりんご｜産地とつくり手",
    description:
      "りんごワーク研究所は、青森県板柳町にあります。町の産業振興公社が運営し、板柳町の完熟りんごを皮から種まで丸ごと搾ったストレート果汁をつくっています。りんごワーク研究所のドリンクも並べています。",
    lead: "皮から、種まで。",
    paragraphs: [
      "りんごワーク研究所は青森県板柳町にあり、一般財団法人板柳町産業振興公社が運営しています。板柳町の完熟りんごを、皮から種まで丸ごと搾るのが、この研究所のジュースです。",
      "看板は、オリジナルテイストです。木の上で熟した紅玉を中心に数種類のりんごを合わせたストレート果汁で、りんごワーク研究所ができた当初から、ずっとつくられてきた代表の一本です。",
      "スウィートテイストは、スターキングが中心。甘みが濃い一本です。",
    ],
    heroSlugs: ["ringowork-original-720", "ringowork-sweet-720", "ringowork-cool-apple-230"],
    sources: [
      {
        label: "オリジナルテイスト 720ml（公式ショップのアーカイブ、2026年4月）",
        href: "http://web.archive.org/web/20260423033855/https://www.ringo-work.com/products/detail.php?product_id=432",
      },
      {
        label: "スウィートテイスト 720ml（公式ショップのアーカイブ、2026年4月）",
        href: "http://web.archive.org/web/20260423031013/https://www.ringo-work.com/products/detail.php?product_id=433",
      },
    ],
  },
  {
    slug: "umaji",
    place: "高知県馬路村",
    placeLines: ["高知県", "馬路村"],
    name: "馬路村農業協同組合",
    metaTitle: "馬路村農協と高知県馬路村のゆず｜産地とつくり手",
    description:
      "高知県馬路村は、面積の96％が山林の村です。少ない農地の段々畑でゆずを育て、馬路村農業協同組合がゆずを搾って届けてきました。ゆずサイダー馬路村など、馬路村のドリンクも紹介します。",
    lead: "山の村、馬路村。",
    paragraphs: [
      "村の面積の96％は山林です。農地は少なく、ゆずは段々畑で育っています。",
      "馬路村農業協同組合は、昔からこの地のゆずを搾り、果汁を届けてきました。その後は、ゆずを使った商品づくりにも力を入れてきました。",
      "村の農家はみな、化学系の肥料や農薬、除草剤を使わないゆずづくりに取り組んでいます。",
    ],
    heroSlugs: ["umaji-yuzu-cider-280"],
    sources: [
      { label: "馬路村農業協同組合の概要", href: "https://www.yuzu.or.jp/ext/company.html" },
      { label: "ゆずサイダー馬路村", href: "https://www.yuzu.or.jp/category/7/203730.html", shop: true },
    ],
  },
];

/**
 * ドリンクごとの産地とつくり手。5つのつくり手のドリンクだけ。
 * 一行は公式の商品ページか、公式ページから取った原材料（data/drink-facts.json）による。
 */
export const DRINK_ORIGINS: Readonly<Record<string, DrinkOrigin>> = {
  // えひめ飲料
  "pom-mikan-straight-780": { producer: "ehime-inryo", line: "愛媛県産うんしゅうみかんのストレート果汁" },
  "pom-harehime-190": { producer: "ehime-inryo", line: "愛媛県産はれひめのストレート果汁" },
  "pom-kawachi-190": { producer: "ehime-inryo", line: "愛媛県産河内晩柑のストレート果汁" },
  "pom-mikan-190": { producer: "ehime-inryo", line: "愛媛県産うんしゅうみかんの果汁" },
  "pom-gyutto-momo": { producer: "ehime-inryo", line: "スペイン産のももを使った、果汁25％のドリンク" },
  "pom-gyutto-mikan": { producer: "ehime-inryo", line: "うんしゅうみかんの果汁に糖類を合わせた、果汁30％のドリンク" },
  "pom-juice-280": { producer: "ehime-inryo", line: "国産うんしゅうみかんとオレンジの果汁" },
  "pom-juice-200": { producer: "ehime-inryo", line: "国産うんしゅうみかんとオレンジの果汁" },
  "pom-pon-juice-800": { producer: "ehime-inryo", line: "国産うんしゅうみかんとオレンジの果汁" },
  "pom-juice-1000": { producer: "ehime-inryo", line: "国産うんしゅうみかんとオレンジの果汁" },
  "pom-sparkling": { producer: "ehime-inryo", line: "ブラジル産オレンジと国産うんしゅうみかんの果汁に、炭酸を合わせたドリンク" },
  "pom-grape-800": { producer: "ehime-inryo", line: "チリやアメリカなどのぶどうを使った果汁" },
  "pom-apple-800": { producer: "ehime-inryo", line: "スペインやトルコなどのりんごを使った果汁" },
  "pom-iyokan-125": { producer: "ehime-inryo", line: "国産のうんしゅうみかんといよかんの果汁" },
  "pom-toki-190": { producer: "ehime-inryo", place: "青森県", line: "青森県産りんごのトキを使った果汁" },
  "pom-jonagold-190": { producer: "ehime-inryo", place: "青森県", line: "青森県産りんごのジョナゴールドを使った果汁" },
  "pom-kokusan-190": { producer: "ehime-inryo", line: "青森県のりんご、愛媛県のみかんとレモン、北海道のにんじん" },
  "pom-ashita-mikan": { producer: "ehime-inryo", line: "国産うんしゅうみかんの果汁" },
  "pom-mugicha-600": { producer: "ehime-inryo", line: "国産の六条大麦でつくった麦茶" },
  "pom-ocha-500": { producer: "ehime-inryo", line: "国産の緑茶でつくったお茶" },
  "pom-kuro-oolong": { producer: "ehime-inryo", line: "中国産の烏龍茶" },

  // KIMINO
  "kimino-yuzu": { producer: "kimino", line: "手で摘み取ったゆずと、兵庫県の水、有機さとうきび" },
  "kimino-ringo": { producer: "kimino", place: "青森県", line: "青森県産のりんごと、兵庫県の水" },
  "kimino-mikan": { producer: "kimino", place: "和歌山", line: "和歌山で手摘みされたみかんと、兵庫の水、有機さとうきび" },
  "kimino-momo": { producer: "kimino", place: "山梨県", line: "山梨県産の手摘み白桃と、兵庫県の水、有機きび砂糖" },
  "kimino-ume": { producer: "kimino", line: "手で摘み取ったうめと、兵庫県の水、有機さとうきび" },
  "kimino-ringo-water": { producer: "kimino", place: "青森県", line: "青森で手摘みしたりんごの果汁と、西日本の水。砂糖は入っていません" },
  "kimino-mikan-water": { producer: "kimino", place: "和歌山", line: "和歌山で手摘みしたみかんの果汁と、西日本の水。砂糖は入っていません" },
  "kimino-yuzu-water": { producer: "kimino", line: "手摘みのゆずの果汁と、西日本の水。砂糖は入っていません" },
  "kimino-momo-water": { producer: "kimino", place: "山梨県", line: "山梨県で手摘みしたももの果汁と、西日本の水。砂糖は入っていません" },
  "kimino-ume-water": { producer: "kimino", place: "和歌山県", line: "和歌山県で手摘みされたうめの果汁と、西日本の水" },
  "kimino-hojicha": { producer: "kimino", place: "静岡県掛川", line: "静岡県掛川産の茶葉を焙じたほうじ茶" },
  "kimino-sencha": { producer: "kimino", place: "静岡県掛川", line: "静岡県掛川産の茶葉を蒸した煎茶" },

  // JAアオレン
  "aoren-shun-ringo-195": { producer: "aoren", line: "青森県産の王林とふじだけで搾ったストレート果汁" },
  "aoren-sansha-sealed-195": { producer: "aoren", line: "青森県産のふじに、紅玉を15％合わせたストレート果汁" },
  "aoren-kibou-280": { producer: "aoren", line: "青森県産りんごの品種を合わせたストレート果汁" },
  "aoren-momo100-195": { producer: "aoren", line: "青森県産の桃だけを使った、果汁100％のももジュース" },
  "aoren-shine-280": { producer: "aoren", line: "青森県産のシャインマスカットを使ったドリンク" },
  "aoren-apple-shower-250": { producer: "aoren", line: "青森県産りんごの果汁を25％使った炭酸飲料" },
  "aoren-nebula-sealed-195": { producer: "aoren", line: "青森県産りんごのストレート果汁" },
  "aoren-neputa-sealed-195": { producer: "aoren", line: "りんごのストレート果汁" },
  "aoren-tachineputa-sealed-195": { producer: "aoren", line: "りんごのストレート果汁" },
  "aoren-nebula-regular-195": { producer: "aoren", line: "青森県産りんごの果汁100％" },
  "aoren-tsugaru-kanjuku-1000": { producer: "aoren", line: "青森県産りんごの「つがる」だけを使ったストレート果汁" },
  "aoren-kibou-blend-1000": { producer: "aoren", line: "青森県産りんごの果汁" },
  "aoren-tsugaru-straight-1000": { producer: "aoren", line: "青森県産りんごのストレート果汁" },
  "aoren-nebula-pack-1000": { producer: "aoren", line: "青森県産りんごの果汁100％" },
  "aoren-fuji-280": { producer: "aoren", line: "青森県産りんごの「ふじ」だけを使った果汁100％" },
  "aoren-momo-280": { producer: "aoren", line: "青森県産のももを使った、果汁15％のドリンク" },
  "aoren-apple-carrot-1000": { producer: "aoren", line: "青森県産のりんごとにんじんを使った、果汁70％のドリンク" },

  // りんごワーク研究所
  "ringowork-original-720": { producer: "ringo-work", line: "紅玉を中心に合わせた、板柳町の完熟りんごのストレート果汁" },
  "ringowork-sweet-720": { producer: "ringo-work", line: "スターキングを中心に合わせた、板柳町の完熟りんごのストレート果汁" },
  "ringowork-original-180": { producer: "ringo-work", line: "紅玉を中心に合わせた、板柳町の完熟りんごのストレート果汁" },
  "ringowork-sweet-180": { producer: "ringo-work", line: "スターキングを中心に合わせた、板柳町の完熟りんごのストレート果汁" },
  "ringowork-refresh-720": { producer: "ringo-work", line: "板柳町の完熟りんごのストレート果汁" },
  "ringowork-refresh-180": { producer: "ringo-work", line: "板柳町の完熟りんごのストレート果汁" },
  "ringowork-cool-apple-230": { producer: "ringo-work" },

  // 馬路村農業協同組合
  "umaji-yuzu-cider-280": { producer: "umaji", line: "高知県産のゆずとはちみつに、炭酸を合わせたサイダー" },
  "umaji-gokkun-180": { producer: "umaji", line: "ゆずと、はちみつと、水だけでつくったゆずドリンク" },
};

export function producerPath(producer: Pick<Producer, "slug">): string {
  return `/maker/${producer.slug}/`;
}

export function getProducer(slug: string): Producer | undefined {
  return PRODUCERS.find((producer) => producer.slug === slug);
}

export type DrinkProducer = {
  producer: Producer;
  place: string;
  line?: string;
};

/** The producer block for a drink page, or null when the drink is not from one of the five producers. */
export function producerForDrink(slug: string): DrinkProducer | null {
  const origin = DRINK_ORIGINS[slug];
  if (!origin) {
    return null;
  }
  const producer = getProducer(origin.producer);
  if (!producer) {
    throw new Error(`drink ${slug} names an unknown producer ${origin.producer}`);
  }
  return { producer, place: origin.place ?? producer.place, line: origin.line };
}

/**
 * Drinks of one producer: the ones open to search (index scope keep) first, then the rest,
 * each group in catalog order.
 */
export function producerDrinks(producer: Producer, drinks: readonly Drink[], indexable: (slug: string) => boolean): Drink[] {
  const own = drinks.filter((drink) => DRINK_ORIGINS[drink.slug]?.producer === producer.slug);
  return [...own.filter((drink) => indexable(drink.slug)), ...own.filter((drink) => !indexable(drink.slug))];
}
