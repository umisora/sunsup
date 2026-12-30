import type { StoryImageSpec } from "@/design-system";
import type { MakerStoryData } from "./types";

const WIDTHS = [640, 960, 1280, 1600] as const;
const WIDTHS_1280 = [640, 960, 1280] as const;
const HERO_WIDTHS = [320, 480, 640, 960, 1280, 1600] as const;

const GLASSBOTTLE_URL = "https://glassbottle.org/glassbottlenews/6329";
const NEXTALK_PART1_URL = "https://nextalk-uniadex.com/column/17122648";
const NEXTALK_PART2_URL = "https://nextalk-uniadex.com/column/17122670";
const YOSHIDA_MACHIZUKURI_URL =
  "https://www.town.yoshida.shizuoka.jp/secure/10892/%EF%BC%99%E3%80%80%E6%98%94%E3%81%8B%E3%82%89%E4%BB%8A%E3%81%B8%E3%81%A8%E7%B6%9A%E3%81%8F%E3%81%BE%E3%81%A1%E3%81%A5%E3%81%8F%E3%82%8A.pdf";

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
    lead: "静岡県吉田町にある木村飲料の工場では、かつて夜になると、近くの養殖池でうなぎがはねる「ぽちゃ」という音が聞こえました。うなぎの養殖が盛んなこの町で、木村飲料はわさびやカレーのラムネなど、変わった味の飲み物を作ってきました。",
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
            "静岡県榛原郡吉田町は、大井川が海へ流れ込む河口のすぐそばにあります。大井川の水は地下にも流れ込んでいて、町には豊富な地下水があります。",
            "吉田町では今、ビニールハウスの中でうなぎを育てています。昔は四角い養殖池が広がっていて、空から見るとはっきりわかりました。町でうなぎの養殖が始まったのは川尻という地区で、木村飲料の吉田工場と浜工場もここにあります。",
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
          title: "うなぎの町で、ラムネを作る",
        },
        {
          kind: "spread",
          paragraphs: [
            "木村英文さんの祖父が、1947年に静岡県島田市で飲みものを作り始めました。これが木村飲料の始まりです。英文さんが子どものころは、自宅のすぐ隣に工場がありました。祖父と父はそこでラムネやサイダーを作り、近所の小売店に届けていました。英文さんも、この配達を手伝って育ちました。",
            "1988年には、島田市の工場だけでは注文に追いつけなくなり、吉田町に工場を建てました。吉田工場では今も、昔ながらの「反転式」でラムネを詰めています。ビー玉が入ったびんに炭酸ガスと中身を詰め、びんを逆さまにすると、炭酸ガスの圧力でビー玉が飲み口をふさぎます。木村さんは、ビー玉がカランと鳴る音も、びん越しに見える中身も、ひやっとした口当たりも楽しめるので、ラムネは五感で楽しめる飲み物だと話しています。",
          ],
          image: KIMURA_PHOTOS.ramuneBottle,
          aspectRatio: "3 / 4",
        },
        {
          kind: "prose",
          paragraphs: [
            "工場を建てたころ、周りにはうなぎの養殖池が広がっていました。この土地がうなぎの産地になったのは大正時代です。川尻は江戸時代から明治時代にかけて大井川の洪水に何度も見舞われ、大正時代には田んぼの下から冷たい水がわき出して、稲が育たなくなっていました。田んぼをあきらめて工場へ働きに出る人までいました。",
            "川尻を何とかしたいと考えた久保田恭さんは、わき出る水でうなぎを育てることにしました。1922年に本格的に始めると、「うなぎなんかを飼ってもだめだよ。３年と続きはしないよ。」という陰口も聞こえてきました。それでも養殖は成功します。近所の人たちも次々にまねをして、吉田町はうなぎの町として知られるようになりました。",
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
          title: "受験生のための一本から",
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
            "木村英文さんは1980年ごろ、家業である木村飲料に入りました。吉田町に工場を建ててからは、大手メーカーから頼まれて飲み物を作る仕事も始めます。1990年代には大口の注文の話が来て、木村飲料は生産ラインを増やしました。ところが、その商品は販売中止になってしまいます。木村さんは「自力で踏ん張ってやらないと潰される」と思いました。",
            "転機になったのは、当時の営業部長が出したアイデアでした。木村さんは飲み物の仕事とは別に学習塾も営んでいました。そこで、受験生の合格を祈る「必勝合格ダルマサイダー」を企画したのです。パッケージにダルマを描き、サイダーを神社でお払いしてもらうことにしましたが、頼んでもなかなか引き受けてもらえません。37社目に頼んだ地元の神社が、ようやく受けてくれました。",
            "ダルマサイダーは2004年の秋に発売され、全国紙にも紹介されました。翌年の受験シーズンには注文が殺到し、約1か月で50万本を売りました。小さな会社でも、アイデア次第で生き残れる。木村さんはそう自信を持てるようになりました。",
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
          title: "反対されながら作った、変わった味",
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
            "ダルマサイダーの中身は、それまでのサイダーと同じでした。次は味も静岡らしいものにしようと、2006年に伊豆のわさびを使ったラムネを作ります。木村さん自身も最初はおいしいとは感じず、社員からは「こんなまずい飲み物は売れるはずがない」と反対されました。",
            "それでも発売すると、夏が過ぎてもわさびラムネは売れ続けました。買っていたのは静岡を訪れた観光客でした。2007年にカレーラムネを出そうとしたときは、わさびラムネ以上に反対されました。「2年続けてまずい商品を出したら会社が潰れてしまう」という声もあったそうです。それでもカレーラムネを作ったのは、小学生のころ給食で飲んだカレースープの味が忘れられず、再現したかったからでした。わさびラムネを扱っていた店が、カレーラムネも棚に並べてくれました。",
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
          title: "夜の工場で聞いた音から、うなぎコーラへ",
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
            "2015年、木村飲料はうなぎのエキスを使った「うなぎコーラ」を発売しました。土用の丑の日には、予約が殺到しました。発売から2年後のインタビューでは、この商品についてこう話しています。",
          ],
        },
        {
          kind: "quote",
          quote:
            "いつかうなぎの商品を作ることになるかも、という予感があったのですが、30年越しにうなぎの炭酸飲料を作ってしまいました",
          speaker: "木村英文さん",
          sourceLabel: "出典：NexTalk「木村飲料株式会社」2017年10月18日",
          sourceHref: NEXTALK_PART1_URL,
        },
        {
          kind: "prose",
          paragraphs: [
            "いま、木村飲料のラムネは約40か国に輸出されています。一方で、静岡県内でラムネを作り続けている会社は木村飲料だけになりました。木村さんは2026年の取材で、それを寂しいと感じると語っています。それでも、ほかの会社と力を合わせてラムネの魅力を伝えていきたいそうです。",
            "近くの小学校から工場見学を頼まれたことがありましたが、工場には見学者が歩く通路がなく、断らざるをえませんでした。そこで木村飲料は、廃校になった小学校を使って、子どもたちがびん入りラムネを見たり体験したりできる「ラムネ学校」を開く計画を進めています。",
          ],
        },
        {
          kind: "spread",
          paragraphs: [
            "木村飲料では、新商品のアイデアが出ると、早いときは2週間で商品になります。新商品はまず1万本を目標に出すので、売れ残っても大きな負担になりません。そのおかげで、社員も気軽にアイデアを出せるようになりました。静岡のサービスエリアやお土産物店でも、こうした変わり種のサイダーやラムネを売っています。旅の途中に一本見かけたら、吉田町のうなぎの養殖池と、その近くにある工場を思い浮かべてみてください。",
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
    { label: "NexTalk「木村飲料株式会社：前編」", href: NEXTALK_PART1_URL },
    { label: "NexTalk「木村飲料株式会社：後編」", href: NEXTALK_PART2_URL },
    { label: "吉田町「昔から今へと続くまちづくり」", href: YOSHIDA_MACHIZUKURI_URL },
    { label: "木村飲料「ヒストリー」", href: "https://www.kimura-drink.net/company/history/" },
    { label: "木村飲料「会社概要」", href: "https://www.kimura-drink.net/company/outline/" },
    { label: "日本ガラスびん協会の木村飲料取材レポート", href: GLASSBOTTLE_URL },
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
