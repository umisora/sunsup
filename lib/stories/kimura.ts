import type { StoryImageSpec } from "@/design-system";
import type { MakerStoryData } from "./types";

const WIDTHS = [640, 960, 1280, 1600] as const;
const WIDTHS_1280 = [640, 960, 1280] as const;
const HERO_WIDTHS = [320, 480, 640, 960, 1280, 1600] as const;

const GLASSBOTTLE_URL = "https://glassbottle.org/glassbottlenews/6329";

export const KIMURA_PHOTOS = {
  oigawaFuji: {
    basePath: "/images/kimura/01-oigawa-bridge-mt-fuji",
    widths: HERO_WIDTHS,
    width: 1600,
    height: 1064,
    alt: "大井川橋の向こうに雪をいただく富士山を望む、静岡県の風景",
    caption: "大井川橋の向こうに、富士山が見える。",
    position: "50% 42%",
    credit: {
      creditText: "Photo: Hosousu (CC BY 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Shizuoka_Pref_r-381_Oigawa_bridge_and_Mt_Fuji.jpg",
      licenseName: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
  },
  ramuneBottle: {
    basePath: "/images/kimura/02-kimura-ramune-bottle",
    widths: WIDTHS,
    width: 1600,
    height: 2134,
    alt: "ドイツの飲食店で売られていた、青いキャップの木村飲料のびん入りラムネ",
    caption: "木村飲料のびん入りラムネ。ドイツの飲食店で売られていたもの。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Alexande rKlink (CC BY 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Ramune_by_Kimura_Drink_Co_Ltd.jpg",
      licenseName: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
  },
  horaiBridge: {
    basePath: "/images/kimura/03-horai-bridge-oi-river",
    widths: WIDTHS,
    width: 1600,
    height: 1066,
    alt: "広い河原の大井川にかかる、静岡県島田市の木造の蓬莱橋",
    caption: "大井川にかかる、島田市の蓬莱橋。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Saigen Jiro (CC0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Horai_Bridge_(Shimada)-3.jpg",
      licenseName: "CC0",
      licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      note: "※静岡県島田市で撮影された写真（吉田町の工場ではありません）",
    },
  },
  yoshidaPort: {
    basePath: "/images/kimura/04-yoshida-fishing-port-aerial",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "上空から見た静岡県吉田町の吉田漁港と海岸沿いの町並み",
    caption: "上空から見た、吉田町の吉田漁港。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Nesnad (CC BY 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Yoshida_fishing_port_Shizuoka_2023_Jan_06_02-39PM.jpeg",
      licenseName: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
  },
  horaiWalkway: {
    basePath: "/images/kimura/05-horai-bridge-wooden-walkway",
    widths: WIDTHS,
    width: 1600,
    height: 1064,
    alt: "大井川に架かる島田市の木造歩道橋・蓬莱橋の欄干と通路",
    caption: "大井川に架かる蓬莱橋。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Asturio Cantabrio (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Horai_Bridge_ac_(1).jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      note: "※静岡県島田市で撮影された写真（吉田町の工場ではありません）",
    },
  },
  horaiEntrance: {
    basePath: "/images/kimura/06-horai-bridge-entrance",
    widths: WIDTHS_1280,
    width: 1280,
    height: 960,
    alt: "大井川に架かる島田市の蓬莱橋のたもと",
    caption: "蓬莱橋のたもと。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: しんかわな (CC BY-SA 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Houraibashi.jpg",
      licenseName: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      note: "※静岡県島田市で撮影された写真（吉田町の工場ではありません）",
    },
  },
} satisfies Record<string, StoryImageSpec>;

export const KIMURA_STORY_DATA: MakerStoryData = {
  place: "kimura",
  shortPlace: "木村飲料",
  heroImage: KIMURA_PHOTOS.oigawaFuji,
  ogImage: {
    url: "/images/kimura/01-oigawa-bridge-mt-fuji.jpg",
    width: 2400,
    height: 1597,
    alt: KIMURA_PHOTOS.oigawaFuji.alt,
  },
  hero: {
    eyebrow: "静岡県榛原郡吉田町・つくり手のものがたり",
    title: "思いついたら、まずつくってみる。",
    subtitle: "静岡県榛原郡吉田町／木村飲料",
    lead: "大井川の近く、地下水の豊かな吉田町に、木村飲料の工場があります。ラムネやサイダーを作り続けてきたこの会社は、変わった味のサイダーでも、思いついたらまず作ってみます。アイデアから商品になるまで、早いときは2週間です。",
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
            "静岡県榛原郡吉田町は、大井川の近くにあります。地下水が豊かで、水が大切な清涼飲料の製造に向いた場所です。工場の近くには、この水を生かしたうなぎの養殖場も多いそうです。",
            "木村飲料は、この町でラムネやサイダーを作っています。工場は吉田工場と浜工場の2つです。びん入りのサイダーやラムネは浜工場で作られ、ラムネは吉田工場でも作られています。",
            "ずらりと並ぶご当地サイダーの向こうには、ラムネから続く長い歴史と、新しい味を次々に生み出す工場の毎日があります。",
          ],
        },
      ],
    },
    {
      tone: "deep",
      labelledBy: "kimura-chapter-1",
      blocks: [
        {
          kind: "chapterHead",
          id: "kimura-chapter-1",
          number: "01",
          title: "ラムネから始まった会社",
        },
        {
          kind: "spread",
          paragraphs: [
            "木村飲料が清涼飲料水を作り始めたのは、1947年（昭和22年）です。会社として設立されたのは、1953年（昭和28年）。",
            "びん入りラムネづくりは、設立の5年前、1948年に島田食品として始まりました。吉田工場では、ビー玉の入ったびんに炭酸ガスと中身を詰めたあと、びんを逆さまにして、炭酸ガスの圧力でビー玉に飲み口をふさがせる「反転式」という昔ながらの方法を、75年前からずっと続けています。",
            "2006年には、「元祖ビー玉ラムネ」がモンドセレクションの金賞を受けました。",
          ],
          image: KIMURA_PHOTOS.ramuneBottle,
          aspectRatio: "3 / 4",
        },
        {
          kind: "facts",
          label: "つくり手の数字",
          items: [
            { number: "1947", suffix: "年", description: "木村飲料が清涼飲料水の製造を始めた年" },
            { number: "2", suffix: "週間", description: "アイデアから商品になるまでの早さ（最短）" },
            { prefix: "約", number: "40", suffix: "か国", description: "ラムネを輸出している国の数" },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "kimura-chapter-2",
      blocks: [
        {
          kind: "chapterHead",
          id: "kimura-chapter-2",
          number: "02",
          title: "大手の下請けから、自分たちの商品へ",
        },
        {
          kind: "figure",
          image: KIMURA_PHOTOS.horaiBridge,
          layout: "wide",
          aspectRatio: "3 / 2",
        },
        {
          kind: "prose",
          paragraphs: [
            "2004年ごろ、売り上げの7割を占めていた大手メーカーからの仕事が頭打ちになりました。木村飲料は、自分たちの商品を作ることに取り組み始めます。",
            "翌2005年ごろに生まれたのが、「必勝合格ダルマサイダー」です。「おいしいだけでは駄目だと思い」作ったこの一本は、大手の商品に混じって、新商品の売り上げランキングで16位になりました。",
            "2007年には、カレーラムネ、わさびらむね、杏仁ラムネなど、新しい味のラムネが並びます。カレーラムネは、1年で150万本を売り上げました。",
          ],
        },
      ],
    },
    {
      tone: "paper",
      labelledBy: "kimura-chapter-3",
      blocks: [
        {
          kind: "chapterHead",
          id: "kimura-chapter-3",
          number: "03",
          title: "「ユニークな商品は私のアイデアが多いです」",
        },
        {
          kind: "figure",
          image: KIMURA_PHOTOS.yoshidaPort,
          layout: "wide",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: [
            "木村飲料の商品づくりは、アイデアから始まります。レシピを作り、それに合わせてラベルを作り、ガラスびんを選ぶ。代表取締役会長の木村英文さんは、会社の強みをこう話しています。",
          ],
        },
        {
          kind: "quote",
          quote: "「木村飲料の強みはアイデアから製品化までが早いことで、早くて2週間、遅くても1ヶ月以内には製品化できます。」",
          speaker: "木村飲料 代表取締役会長 木村英文さん",
          sourceLabel: "出典：日本ガラスびん協会「広報委員会取材レポート 木村飲料株式会社様」2026年2月4日",
          sourceHref: GLASSBOTTLE_URL,
        },
        {
          kind: "prose",
          paragraphs: [
            "アマビエサイダーも、1か月かからずに商品になり、2019年の売り上げトップの商品になりました。",
          ],
        },
        {
          kind: "quote",
          quote: "「思いついたらすぐ行動し、製品をつくってしまう。失敗も多いが、それを会社の強み、エンジンとして考えています。」",
          speaker: "木村英文さん",
          sourceLabel: "出典：同上",
          sourceHref: GLASSBOTTLE_URL,
        },
        {
          kind: "prose",
          paragraphs: [
            "変わった味は、県内のアンテナショップに試作品を置いて、お客さんの意見を聞きながら仕上げます。わさびラムネを出したときは、「もっとおいしくした方がいい」という意見が多く、わさびのツンとする味を抜くように調整したそうです。",
            "そして、最後に大事なのはおいしさだと、木村さんは言います。",
          ],
        },
        {
          kind: "quote",
          quote: "「とりあえず飲んでみて、「おいしい」と思ったら発売して、「まずい」と思ったらお蔵入りです。」",
          speaker: "木村英文さん",
          sourceLabel: "出典：同上",
          sourceHref: GLASSBOTTLE_URL,
        },
        {
          kind: "seasons",
          heading: "一本ができるまで",
          items: [
            { title: "アイデア", description: "まずアイデアが先にある" },
            { title: "レシピ", description: "アイデアをもとに味を作る" },
            { title: "ラベル", description: "味に合わせてラベルを作る" },
            { title: "ガラスびん", description: "商品に合うびんを選ぶ", highlight: true },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "kimura-chapter-4",
      blocks: [
        {
          kind: "chapterHead",
          id: "kimura-chapter-4",
          number: "04",
          title: "ラムネを、世界と子どもたちへ",
        },
        {
          kind: "figure",
          image: KIMURA_PHOTOS.horaiWalkway,
          layout: "wide",
          aspectRatio: "3 / 2",
        },
        {
          kind: "prose",
          paragraphs: [
            "工場では、ラムネやサイダーの商品ごとに、詰めるときの炭酸のガス圧を変えています。果汁が多い商品は、炭酸が強いと酸味を感じやすいため、ガス圧を控えめにするそうです。",
            "木村飲料のラムネは、いま約40か国に輸出されています。ラムネは直接飲めて、ビー玉がカランと鳴り、中身が見えて、ひやっとした口当たりも楽しめる。木村さんは、ラムネを「まさに五感で楽しめるソフトドリンク」と話しています。",
            "かつて全国に2,000社以上あったラムネ・サイダーの製造会社は、いまでは数十社まで減りました。静岡県内では、20年前から木村飲料だけだそうです。",
          ],
        },
        {
          kind: "quote",
          quote: "「静岡県内では、20年前から当社だけです。寂しいことではありますが、これからも各社で力を合わせて、世界にラムネの魅力を伝えていきたいと思います。」",
          speaker: "木村英文さん",
          sourceLabel: "出典：日本ガラスびん協会「広報委員会取材レポート 木村飲料株式会社様」2026年2月4日",
          sourceHref: GLASSBOTTLE_URL,
        },
        {
          kind: "spread",
          paragraphs: [
            "近くの小学校から工場見学を頼まれても、工場に見学通路がないため、お断りするしかなかったそうです。そこで、廃校になった小学校を使って、びん入りラムネの見学体験型工場「ラムネ学校」を開く計画が進んでいます。",
          ],
          image: KIMURA_PHOTOS.horaiEntrance,
          aspectRatio: "4 / 3",
        },
      ],
    },
  ],
  drinksChapter: {
    number: "05",
    title: "木村飲料のドリンク",
    lead: "富士山ゆずサイダーや静岡みかんサイダーなど、静岡の果物や富士山を映した木村飲料のドリンクを並べました。集まりのテーブルに、びんのサイダーをどうぞ。",
    showcaseLabel: "木村飲料のドリンク",
    columns: 4,
  },
  sources: [
    { label: "木村飲料「ヒストリー」", href: "https://www.kimura-drink.net/company/history/" },
    { label: "木村飲料「会社概要」", href: "https://www.kimura-drink.net/company/outline/" },
    {
      label: "日本ガラスびん協会「広報委員会取材レポート 木村飲料株式会社様」（2026年2月4日）",
      href: GLASSBOTTLE_URL,
    },
    {
      label: "全国清涼飲料連合会「静岡 木村飲料」",
      href: "https://www.j-sda.or.jp/learning/local-products/drink/shizuoka_kimura.php",
    },
    {
      label: "日本語版Wikipedia「木村飲料」",
      href: "https://ja.wikipedia.org/wiki/%E6%9C%A8%E6%9D%91%E9%A3%B2%E6%96%99",
    },
  ],
  photoCredits: [
    { subject: "ヒーロー（大井川橋と富士山）", ...KIMURA_PHOTOS.oigawaFuji.credit },
    { subject: "第1章（木村飲料のびん入りラムネ）", ...KIMURA_PHOTOS.ramuneBottle.credit },
    { subject: "第2章（島田市の蓬莱橋）", ...KIMURA_PHOTOS.horaiBridge.credit },
    { subject: "第3章（上空から見た吉田漁港）", ...KIMURA_PHOTOS.yoshidaPort.credit },
    { subject: "第4章（蓬莱橋の木の橋）", ...KIMURA_PHOTOS.horaiWalkway.credit },
    { subject: "第4章の補助（蓬莱橋のたもと）", ...KIMURA_PHOTOS.horaiEntrance.credit },
  ],
  derivativeNotice:
    "※CC BY-SA ライセンスの写真（蓬莱橋の木の橋／蓬莱橋のたもと）はリサイズおよび WebP 変換を行って掲載しており、加工画像にもそれぞれ同一のライセンス（CC BY-SA 3.0 / CC BY-SA 4.0）が適用されます。各風景写真は大井川周辺・島田市・吉田町の風景であり、木村飲料の工場を撮影したものではありません。",
};
