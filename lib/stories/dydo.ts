import type { StoryImageSpec } from "@/design-system";
import type { MakerStoryData } from "./types";

const WIDTHS = [640, 960, 1280, 1600] as const;
const WIDTHS_1200 = [640, 960, 1200] as const;
const HERO_WIDTHS = [320, 480, 640, 960, 1280, 1600] as const;

const GIGAZINE_URL = "https://gigazine.net/news/20171109-dydo-interview-coffee-development/";

export const DYDO_PHOTOS = {
  nakanoshimaHero: {
    basePath: "/images/dydo/01-nakanoshima-cityscape-river",
    widths: HERO_WIDTHS,
    width: 1600,
    height: 1068,
    alt: "青空の下、川沿いに大阪市中央公会堂とビル群が並ぶ難波橋から見た大阪・中之島",
    caption: "難波橋から見た、大阪・中之島。",
    position: "42% 45%",
    credit: {
      creditText: "Photo: 掬茶 (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Cityscapes_of_Nakanoshima,_Osaka_from_Naniwa_Bridge_20250901.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  deliveryTruck: {
    basePath: "/images/dydo/02-dydo-delivery-truck-osaka",
    widths: WIDTHS,
    width: 1600,
    height: 680,
    alt: "大阪の街でDyDoのロゴ入りトラックから段ボール箱を降ろす様子",
    caption: "大阪の街で、ダイドーのトラックから商品を運ぶ様子。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: bongs Lee (CC BY 2.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:%E3%83%80%E3%82%A4%E3%83%89%E3%83%BC_2017_(32870334744).jpg",
      licenseName: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
  },
  coffeeBeans: {
    basePath: "/images/dydo/06-roasted-coffee-beans",
    widths: WIDTHS,
    width: 1600,
    height: 1068,
    alt: "浅煎りから深煎りまで焙煎の深さが違うコーヒー豆を並べた写真",
    caption: "焙煎の深さが違うコーヒー豆。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Alorin (CC BY 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:15_grams_of_coffee_roasted_to_different_degrees.jpg",
      licenseName: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      note: "※一般的なコーヒー豆の写真（ダイドーブレンドの豆ではありません）",
    },
  },
  vendingRefill: {
    basePath: "/images/dydo/03-dydo-vending-machine-refill",
    widths: WIDTHS,
    width: 1600,
    height: 2134,
    alt: "DyDoの作業着を着た担当者が扉を開けた自動販売機に商品を補充する様子",
    caption: "ダイドーの自動販売機に、商品を補充する様子。",
    position: "50% 42%",
    credit: {
      creditText: "Photo: Nesnad (CC BY 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Inside_a_Japanese_vending_machine_being_refilled_-_July_12_2019.jpeg",
      licenseName: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      note: "※ダイドーの自動販売機の写真（撮影場所の記載はありません）",
    },
  },
  fruitOle: {
    basePath: "/images/dydo/04-dydo-fukkokudo-fruit-ole",
    widths: WIDTHS_1200,
    width: 1200,
    height: 1600,
    alt: "グラスに注いだ飲料と並んだダイドー・復刻堂フルーツオレのボトル",
    caption: "ダイドー・復刻堂フルーツオレ。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Kuha455405 (CC BY-SA 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Fruit_Milk.jpg",
      licenseName: "CC BY-SA 3.0",
      licenseUrl: "http://creativecommons.org/licenses/by-sa/3.0/",
    },
  },
  nakanoshimaBridges: {
    basePath: "/images/dydo/05-nakanoshima-river-bridges",
    widths: WIDTHS,
    width: 1600,
    height: 1066,
    alt: "川と橋に囲まれた大阪・中之島の風景",
    caption: "中之島の川と橋。",
    position: "50% 48%",
    credit: {
      creditText: "Photo: KimonBerlin (CC BY-SA 2.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Looking_back_at_Nakanoshima,_with_the_fountain_at_the_tip_of_the_island_(5236985782).jpg",
      licenseName: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    },
  },
} satisfies Record<string, StoryImageSpec>;

export const DYDO_STORY_DATA: MakerStoryData = {
  place: "dydo",
  shortPlace: "ダイドー",
  heroImage: DYDO_PHOTOS.nakanoshimaHero,
  ogImage: {
    url: "/images/dydo/01-nakanoshima-cityscape-river.jpg",
    width: 2400,
    height: 1603,
    alt: DYDO_PHOTOS.nakanoshimaHero.alt,
  },
  hero: {
    eyebrow: "大阪市・つくり手のものがたり",
    title: "朝いちばんの舌で、缶コーヒーをそろえた。",
    subtitle: "大阪市／ダイドードリンコ",
    lead: "ダイドードリンコは、自動販売機でドリンクを届けてきた会社です。1975年に生まれた「ダイドーブレンドコーヒー」は、ホテルで出されるドリップコーヒーの味を目指して作られました。工場ごとに水が違うなかで味をそろえるため、開発した人たちは、舌がいちばん敏感な朝にコーヒーを飲み比べました。",
  },
  bands: [
    {
      tone: "paper",
      label: "導入",
      blocks: [
        {
          kind: "prose",
          variant: "intro",
          paragraphs: [
            "大阪の中之島は、堂島川と土佐堀川にはさまれた細長い島です。川沿いにビルが並び、大阪市中央公会堂もここにあります。ダイドードリンコの本社は、この中之島にあります。",
            "ダイドードリンコの始まりは、置き薬の会社、大同薬品工業の新しい事業でした。お客さんの身近な場所に箱を置いて、暮らしに役立つものを届ける。その考え方が、いまの自動販売機にもつながっています。",
            "自販機で何気なく選ぶ一本の缶コーヒーには、味をそろえるために重ねられた、たくさんの味見があります。",
          ],
        },
      ],
    },
    {
      tone: "deep",
      labelledBy: "dydo-chapter-1",
      blocks: [
        {
          kind: "chapterHead",
          id: "dydo-chapter-1",
          number: "01",
          title: "薬箱から、道ばたの自販機へ",
        },
        {
          kind: "figure",
          image: DYDO_PHOTOS.deliveryTruck,
          layout: "wide",
          aspectRatio: "1600 / 680",
        },
        {
          kind: "prose",
          paragraphs: [
            "1947年（昭和22年）、薬を自由に作って配れるようになると、大同薬品工業は家庭を一軒一軒訪ねて販路を広げました。家庭や事業所に薬箱を置いてもらい、それぞれに合った薬を届けていたのです。",
            "1970年代になると、道路や建物が各地で作られ、車の交通量が大きく増えました。国道沿いのパーキングやガソリンスタンドに、卓上型自販機と呼ばれる小さな自販機を置き、当時はまだ珍しかった缶コーヒーを売ったところ、トラックの運転手たちに人気が出ました。",
            "1975年（昭和50年）、大阪市都島区でダイドー株式会社が設立されます。",
          ],
        },
        {
          kind: "facts",
          label: "つくり手の数字",
          items: [
            { number: "1975", suffix: "年", description: "「ダイドーブレンドコーヒー」が生まれた年" },
            { number: "5", suffix: "種類以上", description: "ダイドーブレンドに配合したコーヒー豆の種類" },
            { number: "55", suffix: "度", description: "ホットの缶コーヒーが自販機の中で保たれる温度" },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "dydo-chapter-2",
      blocks: [
        {
          kind: "chapterHead",
          id: "dydo-chapter-2",
          number: "02",
          title: "ホテルのドリップコーヒーを、缶で",
        },
        {
          kind: "figure",
          image: DYDO_PHOTOS.coffeeBeans,
          layout: "wide",
          aspectRatio: "3 / 2",
        },
        {
          kind: "prose",
          paragraphs: [
            "1973年に「ダイドージャマイカンブレンドコーヒー」を発売したあと、社長から「ホテルの喫茶室で出されるようなドリップコーヒーの味を再現したい」と頼まれ、新しい商品の開発が始まりました。",
            "ところが、ジャマイカの豆は手に入りません。開発に携わった髙橋豊さんは、当時のことをこう振り返っています。",
          ],
        },
        {
          kind: "quote",
          quote:
            "「ジャマイカの豆が入ってこないということもあって、ジャマイカの豆から中南米の豆に置き換えたんですね。でもその時に、当時の社長が「ジャマイカンコーヒーと同じ味わいを作れ」とめちゃくちゃなことを言う。」",
          speaker: "大同薬品工業 髙橋豊社長",
          sourceLabel: "出典：GIGAZINE 2017年11月9日",
          sourceHref: GIGAZINE_URL,
        },
        {
          kind: "prose",
          paragraphs: [
            "当時は3種類ほどの豆をブレンドする会社が多く、それでは配合がほぼ決まってしまいます。そこで豆の数を増やし、5種類以上の豆を合わせて、ほかの会社にまねされにくい複雑な味を目指しました。",
            "もう一つの課題は、おいしいホットの缶コーヒーでした。自販機の中で、約55度のまま、しばらく味を保たなければなりません。",
          ],
        },
      ],
    },
    {
      tone: "paper",
      labelledBy: "dydo-chapter-3",
      blocks: [
        {
          kind: "chapterHead",
          id: "dydo-chapter-3",
          number: "03",
          title: "朝、何も食べずに飲み比べる",
        },
        {
          kind: "prose",
          paragraphs: [
            "製造する場所が増えると、どこで作っても同じ味にすることが難しくなりました。いちばん大きな理由は、水の違いだったといいます。",
          ],
        },
        {
          kind: "quote",
          quote: "「まずね、一番大きいのは水が違うことです。」",
          speaker: "髙橋豊さん",
          sourceLabel: "出典：GIGAZINE 2017年11月9日",
          sourceHref: GIGAZINE_URL,
        },
        {
          kind: "spread",
          paragraphs: [
            "水は変えられないので、豆の焙煎の仕方や、抽出の方法を少しずつ変えるしかありませんでした。味の違いを確かめるのは、舌がいちばん敏感な朝です。",
          ],
          image: DYDO_PHOTOS.vendingRefill,
          aspectRatio: "3 / 4",
        },
        {
          kind: "quote",
          quote: "「当時の私は酒もタバコもやらなかったので、朝来た時に口をゆすいで6～7種類のコーヒーのサンプルを飲み比べました。」",
          speaker: "髙橋豊さん",
          sourceLabel: "出典：同上",
          sourceHref: GIGAZINE_URL,
        },
        {
          kind: "prose",
          paragraphs: ["こうして1975年、「ダイドーブレンドコーヒー」が生まれ、会社の主力商品になりました。"],
        },
        {
          kind: "seasons",
          heading: "ダイドーブレンドができるまで",
          items: [
            { period: "1973年", title: "前の商品", description: "「ダイドージャマイカンブレンドコーヒー」を発売" },
            { period: "開発中", title: "ホテルの味", description: "ホテルのドリップコーヒーの味を目指して研究する" },
            { period: "開発中", title: "豆の配合", description: "5種類以上の豆を合わせて味を作る" },
            {
              period: "1975年",
              title: "誕生",
              description: "「ダイドーブレンドコーヒー」が生まれる",
              highlight: true,
            },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "dydo-chapter-4",
      blocks: [
        {
          kind: "chapterHead",
          id: "dydo-chapter-4",
          number: "04",
          title: "自販機というお店を、全国へ",
        },
        {
          kind: "spread",
          paragraphs: [
            "ダイドードリンコは自社の工場を持たず、商品の製造をすべて協力工場に任せています。自販機というお店で選ぶ楽しさを届けるには、置く場所に合った品ぞろえが必要で、多くの商品がいるからです。全国の協力工場に分けて製造を任せることで、商品開発と自販機の運営に力を注げるといいます。",
            "自販機そのものも、時代とともに変わってきました。2000年には、「おはようございます」「冷たいお飲み物はいかがですか？」などと話しかける自販機が登場しています。",
          ],
          image: DYDO_PHOTOS.fruitOle,
          aspectRatio: "3 / 4",
        },
        {
          kind: "prose",
          paragraphs: [
            "1990年代には、小容量の缶コーヒー「デミタスコーヒー」や、果汁飲料「さらっとしぼったオレンジ」が生まれました。「さらっとしぼったオレンジ」は2018年に一度販売を終えましたが、再発売を求める声がSNSなどで増え、ボトル缶の新しい商品として復活しました。",
          ],
        },
        {
          kind: "figure",
          image: DYDO_PHOTOS.nakanoshimaBridges,
          layout: "wide",
          aspectRatio: "3 / 2",
        },
      ],
    },
  ],
  drinksChapter: {
    number: "05",
    title: "ダイドードリンコのドリンク",
    lead: "ダイドーブレンドコーヒーやデミタスティー、復刻堂フルーツオ・レなど、ダイドードリンコのドリンクを並べました。集まりの休憩に、缶のコーヒーやお茶をどうぞ。",
    showcaseLabel: "ダイドードリンコのドリンク",
    columns: 4,
  },
  sources: [
    { label: "ダイドードリンコ「ダイドードリンコの歴史」", href: "https://www.dydo.co.jp/corporate/history/" },
    { label: "ダイドードリンコ「会社概要」", href: "https://www.dydo.co.jp/corporate/profile/" },
    {
      label: "GIGAZINE（2017年11月9日）「コーヒーを『バケツ一杯飲んだ』ダイドーブレンド開発秘話はマジなのか？」",
      href: GIGAZINE_URL,
    },
  ],
  photoCredits: [
    { subject: "ヒーロー（難波橋から見た中之島）", ...DYDO_PHOTOS.nakanoshimaHero.credit },
    { subject: "第1章（大阪の街のダイドーのトラック）", ...DYDO_PHOTOS.deliveryTruck.credit },
    { subject: "第2章（焙煎の深さが違うコーヒー豆）", ...DYDO_PHOTOS.coffeeBeans.credit },
    { subject: "第3章（ダイドーの自販機への補充）", ...DYDO_PHOTOS.vendingRefill.credit },
    { subject: "第4章（復刻堂フルーツオレ）", ...DYDO_PHOTOS.fruitOle.credit },
    { subject: "第4章の補助（中之島の川と橋）", ...DYDO_PHOTOS.nakanoshimaBridges.credit },
  ],
  derivativeNotice:
    "※CC BY-SA ライセンスの写真（難波橋から見た中之島／復刻堂フルーツオレ／中之島の川と橋）はリサイズおよび WebP 変換を行って掲載しており、加工画像にもそれぞれ同一のライセンス（CC BY-SA 2.0 / CC BY-SA 3.0 / CC BY-SA 4.0）が適用されます。自動販売機への補充の写真は表示向きを補正して掲載しています。コーヒー豆の写真は一般的な豆の写真であり、ダイドーブレンドの豆ではありません。",
};
