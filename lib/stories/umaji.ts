import type {
  SeasonItem,
  StoryFactItem,
  StoryImageSpec,
  StoryPhotoCreditItem,
  StorySourceItem,
} from "@/design-system";
import type { MakerStoryData } from "./types";

const WIDTHS = [640, 960, 1280, 1600] as const;
const HERO_WIDTHS = [320, 480, 640, 960, 1280, 1600] as const;
const R_TSUSHIN_URL = "https://www.r-tsushin.com/people/pioneer/mochifumi_totani/";

export const UMAJI_PHOTOS = {
  valley: {
    basePath: "/images/umaji/01-umaji-village-valley",
    widths: HERO_WIDTHS,
    width: 1600,
    height: 1064,
    alt: "深い緑の山々に囲まれた高知県馬路村馬路地区の全景。山あいを安田川が流れ、集落が広がっている",
    caption: "馬路村馬路地区の全景（山と安田川）",
    position: "50% 34%",
    credit: {
      creditText: "Photo: Saigen Jiro (CC0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File%3AUmaji-chiku_in_Umaji-mura%2C_zenkei.jpg",
      licenseName: "CC0",
      licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    },
  },
  senbonyama: {
    basePath: "/images/umaji/02-senbonyama-mountains",
    widths: WIDTHS,
    width: 1600,
    height: 1106,
    alt: "深い緑の杉林と霧が重なる高知県馬路村・千本山の山並み",
    caption: "千本山の深い緑と霧",
    position: "50% 42%",
    credit: {
      creditText: "Photo: Dokudami (CC BY-SA 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File%3ASenbon01.jpg",
      licenseName: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
  },
  terraced: {
    basePath: "/images/umaji/03-umaji-terraced-fields",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "山の斜面に石垣が連なる高知県馬路村の段々畑と集落の風景",
    caption: "石垣の段々畑と山の暮らし",
    position: "50% 24%",
    credit: {
      creditText: "Photo: yano@mama.akari.ne.j… (CC BY-SA 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File%3AEntrance_street_of_umaji_village_-_panoramio.jpg",
      licenseName: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
  },
  nishikawa: {
    basePath: "/images/umaji/04-nishikawa-autumn-valley",
    widths: WIDTHS,
    width: 1600,
    height: 1066,
    alt: "色づく木々と澄んだ川が流れる秋の高知県馬路村・西川渓谷",
    caption: "馬路村・西川渓谷の秋",
    position: "50% 46%",
    credit: {
      creditText: "Photo: r18 INO (PACHIMO) (CC BY 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File%3A%E8%A5%BF%E5%B7%9D%E6%B8%93%E8%B0%B7_-_panoramio_(1).jpg",
      licenseName: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
  },
  raindrops: {
    basePath: "/images/umaji/05-yuzu-raindrops-branch",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "雨露をまとった完熟ゆずの果実と緑の葉",
    caption: "雨露をまとったゆずの果実",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Asiainfocenter (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File%3AZrele_Yuzu.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      note: "※一般的なゆず果実の写真（馬路村で撮影されたものではありません）",
    },
  },
  sunlight: {
    basePath: "/images/umaji/06-yuzu-sunlight-leaves",
    widths: WIDTHS,
    width: 1600,
    height: 1066,
    alt: "木漏れ日のなかで緑の葉に包まれて実るゆずの果実",
    caption: "木漏れ日のなかのゆず",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Nikita from Russian Federation (CC BY 2.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File%3AYuzu_oranges_(6459456959).jpg",
      licenseName: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      note: "※一般的なゆず果実の写真（馬路村で撮影されたものではありません）",
    },
  },
} satisfies Record<string, StoryImageSpec>;

export const UMAJI_OG_IMAGE = {
  url: "/images/umaji/01-umaji-village-valley.jpg",
  width: 1920,
  height: 1277,
  alt: UMAJI_PHOTOS.valley.alt,
} as const;

export const UMAJI_STORY = {
  place: "umaji",
  shortPlace: "馬路村",
  hero: {
    eyebrow: "高知県安芸郡・産地とつくり手",
    title: "11月、村じゅうがゆずの香りに包まれる。",
    titlePhrases: ["11月、村じゅうが", "ゆずの香りに包まれる。"],
    subtitle: "高知県・馬路村／馬路村農業協同組合",
    lead: "面積の96％が山林、人口は800人ほど。高知の奥地にある馬路村では、11月のひと月だけで約800トンのゆずを摘みきります。林業の衰退から始まったゆずづくりは、いま村の暮らしそのものです。",
  },
  intro: [
    "安田川に沿って山あいへ入っていくと、視界は深い緑に染まります。高知県東部の馬路村は、面積の96％が山林で、年間の雨量は3,000ミリを超え、朝晩の冷え込みもはっきりしています。",
    "ふだんは静かな村です。けれど11月になると空気が一変します。山の斜面に広がる段々畑が黄色く色づき、道ばたまで甘くすっぱい香りが流れてきます。",
  ],
  chapter1: {
    number: "01",
    title: "96％が山、かつては杉を運んだ村",
    paragraphs: [
      "馬路村は、もともとゆずの村ではありませんでした。日本三大美林のひとつ「魚梁瀬杉（やなせすぎ）」の産地で、かつては西日本最大級の森林鉄道が山を走っていたのです。千本山には、いまも樹齢200年から300年、高さ50メートル近い杉の巨木がまっすぐ天へ伸びています。",
      "昭和の中ごろ、林業が衰えました。多いときには3,500人ほどいた村の人口も減り続け、2024年時点では799人です。",
      "「ないものだらけ」の山あいで、村の人たちが目を向けたのは、昔からちらし寿司の酢として台所にあったゆずでした。1965年ごろから栽培の研究が始まり、急な山の斜面に石垣を組んだ段々畑へと、少しずつゆずの木が増えていきました。",
    ],
    facts: [
      { number: "96", suffix: "％", description: "村の面積に占める山林の割合" },
      { number: "799", suffix: "人", description: "馬路村の人口（2024年時点。約8人に1人が農協で働く）" },
      { prefix: "約", number: "800", suffix: "トン", description: "11月のひと月ほどで村じゅうから収穫されるゆずの量" },
    ] satisfies readonly StoryFactItem[],
  },
  chapter2: {
    number: "02",
    title: "見た目の悪さを、加工品で強みに変えた",
    beforeQuote: [
      "山の中腹の段々畑は風が強く、枝には鋭いトゲもあります。皮に傷がつきやすく、生果では値が付きにくい。高齢化が進む農家にとって、見栄えをそろえて出荷するのは重い負担でした。",
      "1975年ごろから、馬路村農協は「見た目を気にしなくていい加工品」へ舵を切ります。簡単ではありませんでした。各地の物産展を年間80日以上まわっても、1週間で売上5万円、経費が25万円という苦しい日が続き、1981年に手探りで通信販売を始めます。",
      "転機は1980年代の後半です。1986年にぽん酢しょうゆ「ゆずの村」、1988年にはちみつ入りゆず飲料「ごっくん馬路村」を発売し、西武百貨店の「日本の101村展」でそれぞれ最優秀賞と農林部門賞を受け、小さな村の名前が一気に全国へ広がりました。",
      "農協時代、新しくゆずを始めたい農家から相談を受けるたびに、前組合長の東谷望史（とうたに もちふみ）さんは必ずこう答えていたといいます。",
    ],
    quote: {
      quote: "「責任持って全部売るき、やってや」",
      speaker: "馬路村農協 前組合長・東谷望史さん",
      sourceLabel: "出典：料理通信 2025年2月13日",
      sourceHref: R_TSUSHIN_URL,
    },
    afterQuote: [
      "言い切ったからには、農協も必死で売る。その約束の積み重ねが、農家と農協の信頼を育てました。",
    ],
  },
  chapter3: {
    number: "03",
    title: "11月のひと月、村人総出で摘みきる",
    beforeInset: [
      "畑仕事は真冬から止まりません。1月に虫の対策をし、2月と3月に肥料を足して枝を整え、4月に新芽が吹いて5月に白い花が咲きます。6月から青い実がふくらみ始め、山の寒暖差を受けて秋に色づきます。",
      "そして11月。一般にゆずの旬は年明けまで続きますが、馬路村では11月のわずかひと月ほどで、村じゅうのゆず約800トンを一気に摘みきります。この時期がいちばん香るからです。",
    ],
    afterInset: [
      "収穫カゴを肩にかけ、鋭いトゲを避けながら、ひとつずつ手で摘む。農家だけでは手が足りず、遠くで暮らす家族が応援に駆けつけ、近年は県外から約2週間滞在して収穫に加わるワーキングホリデーの若者も増えました。",
      "香りは果皮に多く含まれます。だから工場では、果実をまるごと搾るのが鉄則です。搾りたての果汁はすぐ冷凍し、1年を通してドリンクや調味料の原料にします。秋の「ゆずはじまる祭」には、人口800人ほどの村に4,000人から5,000人もの人が訪れます。",
    ],
    seasonHeading: "ゆずの1年",
    seasons: [
      { period: "1〜3月", title: "冬の手入れ", description: "虫対策、施肥、剪定と根切り" },
      { period: "4〜5月", title: "芽吹きと花", description: "新芽が出て、山あいに白い花が咲く" },
      { period: "6〜10月", title: "実が育つ", description: "寒暖差と雨を受け、青い実がゆっくり色づく" },
      {
        period: "11月",
        title: "一斉収穫と搾汁",
        description: "村人総出で約800トンを収穫。まるごと搾ってすぐ冷凍",
        highlight: true,
      },
    ] satisfies readonly SeasonItem[],
  },
  chapter4: {
    number: "04",
    title: "「お客さんが喜ぶ農業へ」と選んだ有機の道",
    beforeQuote: [
      "2001年、国の制度が変わり、認証のない作物は「有機」「無農薬」と名乗れなくなりました。馬路村農協が村全体で有機農法へ切り替える案を出したとき、農家からは「なぜ、わざわざ手間が増える道を選ぶのか」と反発が起きます。",
      "空気を変えたのは、ある組合員（部会長）のひとことでした。",
    ],
    quote: {
      quote: "「お客さんが喜んでくれるなら、お客さんが喜ぶ農業へ舵を切ってみんかえ。農協の言う通りにやってみんかえ」",
      speaker: "馬路村農協の組合員",
      sourceLabel: "出典：料理通信 2025年2月13日",
      sourceHref: R_TSUSHIN_URL,
    },
    afterQuote: [
      "通販を通じて、待つ人の顔が見えていたからこそ出た言葉です。",
      "以来、馬路村ではすべての農家が化学系の肥料・農薬・除草剤を使わずにゆずを育て、果汁を搾ったあとに残る皮や種のかすも堆肥にして畑へ戻しています。2024年には「オーガニックビレッジ」を宣言し、耕作面積に占める有機面積の割合は81％で全国1位になりました。",
      "農協の各部署には、いまも必ず農家も兼ねる職員がいます。2003年に完成した「ゆずの森加工場」は、山の景色を壊さないよう土佐漆喰と木で建てられました。70歳で組合長を退いた東谷さんも、いまは山奥の畑でゆずを育てています。名刺の電話番号の横には、「山に入ると通じません」とあるそうです。",
    ],
  },
  chapter5: {
    number: "05",
    title: "馬路村農業協同組合のドリンク",
    lead: "11月にまるごと搾った馬路村のゆず果汁を使ったドリンクです。飲み会や手土産の一本を選ぶとき、山の空気ごとテーブルに置けます。",
  },
  sources: [
    {
      label: "料理通信（2025年2月13日）「『山の暮らしでどこまで稼げるか』高知・馬路村ブランド仕掛け人の地域のおこし方 ゆず栽培と自伐型林業農家・東谷望史」",
      href: R_TSUSHIN_URL,
    },
    {
      label: "高知県・馬路村公式ホームページ「村の歴史」",
      href: "https://vill.umaji.lg.jp/about/history/",
    },
    {
      label: "本州四国連絡高速道路「瀬戸マーレ vol.34」『旬、到来。ゆずの香りと彩りに包まれる馬路村へ。』",
      href: "https://www.jb-honshi.co.jp/kanko/seto_mare/se_travel/se_travel34_02/index.html",
    },
    {
      label: "サントリー文化財団「サントリー地域文化賞 2003年受賞 高知県 馬路村 柚子のふるさと村づくり」",
      href: "https://www.suntory.co.jp/sfnd/prize_cca/detail/2003cs3.html",
    },
    {
      label: "馬路村農業協同組合 公式通販「馬路村農業協同組合の概要」",
      href: "https://www.yuzu.or.jp/ext/company.html",
    },
  ] satisfies readonly StorySourceItem[],
  photoCredits: [
    {
      subject: "ヒーロー（馬路村馬路地区の全景・山と安田川）",
      ...UMAJI_PHOTOS.valley.credit,
    },
    {
      subject: "第1章（千本山の深い緑と霧）",
      ...UMAJI_PHOTOS.senbonyama.credit,
    },
    {
      subject: "第2章（石垣の段々畑と山の暮らし）",
      ...UMAJI_PHOTOS.terraced.credit,
    },
    {
      subject: "第3章（馬路村・西川渓谷の秋）",
      ...UMAJI_PHOTOS.nishikawa.credit,
    },
    {
      subject: "第3章（雨露をまとったゆずの果実）",
      ...UMAJI_PHOTOS.raindrops.credit,
    },
    {
      subject: "第4章（木漏れ日のなかのゆず）",
      ...UMAJI_PHOTOS.sunlight.credit,
    },
  ] satisfies readonly StoryPhotoCreditItem[],
  derivativeNotice:
    "※CC BY-SA ライセンスの写真（千本山・段々畑・雨露をまとったゆず）はリサイズおよび WebP 変換を行って掲載しており、加工画像にもそれぞれ同一のライセンス（CC BY-SA 3.0 / CC BY-SA 4.0）が適用されます。",
} as const;

export const UMAJI_STORY_DATA: MakerStoryData = {
  place: UMAJI_STORY.place,
  shortPlace: UMAJI_STORY.shortPlace,
  heroImage: UMAJI_PHOTOS.valley,
  ogImage: UMAJI_OG_IMAGE,
  hero: UMAJI_STORY.hero,
  bands: [
    {
      tone: "paper",
      label: "導入",
      blocks: [{ kind: "prose", variant: "intro", paragraphs: UMAJI_STORY.intro }],
    },
    {
      tone: "deep",
      labelledBy: "umaji-chapter-1",
      flushTop: true,
      blocks: [
        { kind: "figure", image: UMAJI_PHOTOS.senbonyama, layout: "full", blendBottom: true },
        {
          kind: "chapterHead",
          id: "umaji-chapter-1",
          number: UMAJI_STORY.chapter1.number,
          title: UMAJI_STORY.chapter1.title,
        },
        { kind: "prose", paragraphs: UMAJI_STORY.chapter1.paragraphs },
        { kind: "facts", items: UMAJI_STORY.chapter1.facts },
      ],
    },
    {
      tone: "tint",
      labelledBy: "umaji-chapter-2",
      blocks: [
        {
          kind: "chapterHead",
          id: "umaji-chapter-2",
          number: UMAJI_STORY.chapter2.number,
          title: UMAJI_STORY.chapter2.title,
        },
        { kind: "figure", image: UMAJI_PHOTOS.terraced, layout: "wide", aspectRatio: "16 / 10" },
        { kind: "prose", paragraphs: UMAJI_STORY.chapter2.beforeQuote },
        { kind: "quote", ...UMAJI_STORY.chapter2.quote },
        { kind: "prose", paragraphs: UMAJI_STORY.chapter2.afterQuote },
      ],
    },
    {
      tone: "paper",
      labelledBy: "umaji-chapter-3",
      blocks: [
        {
          kind: "chapterHead",
          id: "umaji-chapter-3",
          number: UMAJI_STORY.chapter3.number,
          title: UMAJI_STORY.chapter3.title,
        },
        { kind: "figure", image: UMAJI_PHOTOS.nishikawa, layout: "wide", aspectRatio: "3 / 2" },
        { kind: "prose", paragraphs: UMAJI_STORY.chapter3.beforeInset },
        { kind: "figure", image: UMAJI_PHOTOS.raindrops, layout: "inset", aspectRatio: "4 / 3" },
        { kind: "prose", paragraphs: UMAJI_STORY.chapter3.afterInset },
        { kind: "seasons", heading: UMAJI_STORY.chapter3.seasonHeading, items: UMAJI_STORY.chapter3.seasons },
      ],
    },
    {
      tone: "tint",
      labelledBy: "umaji-chapter-4",
      blocks: [
        {
          kind: "chapterHead",
          id: "umaji-chapter-4",
          number: UMAJI_STORY.chapter4.number,
          title: UMAJI_STORY.chapter4.title,
        },
        { kind: "prose", paragraphs: UMAJI_STORY.chapter4.beforeQuote },
        { kind: "quote", ...UMAJI_STORY.chapter4.quote },
        {
          kind: "spread",
          paragraphs: UMAJI_STORY.chapter4.afterQuote,
          image: UMAJI_PHOTOS.sunlight,
          aspectRatio: "3 / 2",
        },
      ],
    },
  ],
  drinksChapter: {
    number: UMAJI_STORY.chapter5.number,
    title: UMAJI_STORY.chapter5.title,
    lead: UMAJI_STORY.chapter5.lead,
    showcaseLabel: "馬路村農業協同組合のドリンク",
    columns: 3,
  },
  sources: UMAJI_STORY.sources,
  photoCredits: UMAJI_STORY.photoCredits,
  derivativeNotice: UMAJI_STORY.derivativeNotice,
};
