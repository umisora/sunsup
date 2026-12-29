import type { StoryImageSpec } from "@/design-system";
import type { MakerStoryData } from "./types";

const WIDTHS = [640, 960, 1280, 1600] as const;
const HERO_WIDTHS = [320, 480, 640, 960, 1280, 1600] as const;

const KIRIN_JOURNAL_2022_URL = "https://www.kirin.co.jp/journal/others/stories/20221028_01/";

export const KIRIN_PHOTOS = {
  yokohamaCranes: {
    basePath: "/images/kirin/01-yokohama-port-sunset-cranes",
    widths: HERO_WIDTHS,
    width: 1600,
    height: 1062,
    alt: "オレンジ色に染まる夕焼け空にコンテナクレーンが浮かぶ横浜港の風景",
    caption: "夕焼けの横浜港と、コンテナクレーン。",
    position: "50% 44%",
    credit: {
      creditText: "Photo: AMANO Jun-ichi (CC BY 3.0 / Wikimedia Commons)",
      commonsUrl:
        "https://commons.wikimedia.org/wiki/File:Gantry_Cranes_in_Yokohama_Port_%E6%A8%AA%E6%B5%9C%E6%B8%AF%E3%82%B3%E3%83%B3%E3%83%86%E3%83%8A%E3%82%AF%E3%83%AC%E3%83%BC%E3%83%B3%E7%BE%A4_-_panoramio.jpg",
      licenseName: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
  },
  returnableBottles: {
    basePath: "/images/kirin/02-kirin-returnable-soft-drink-bottles",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "キリンレモンなどキリンの清涼飲料のリターナブルびんが並ぶ写真",
    caption: "キリンレモンなどの、キリンの清涼飲料のリターナブルびん。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: 栗原 岳 (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Kirin.bottles.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      note: "※1928年当時のびんではありません",
    },
  },
  yokohamaGate: {
    basePath: "/images/kirin/03-kirin-beer-yokohama-factory-gate",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "横浜市鶴見区生麦にあるキリンビール横浜工場の門と守衛所",
    caption: "横浜市鶴見区生麦の、キリンビール横浜工場の門。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Kamemaru2000 (CC BY-SA 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Kirin_beer_yokohama_factory_kanagawa_2009.JPG",
      licenseName: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      note: "※ビール工場の門の写真であり、現在の清涼飲料の工場ではありません",
    },
  },
  minatomiraiHarbour: {
    basePath: "/images/kirin/04-yokohama-minatomirai-harbour",
    widths: WIDTHS,
    width: 1600,
    height: 1202,
    alt: "海とビル群が広がる横浜港・みなとみらい周辺の風景",
    caption: "横浜港の港のあたり。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Zairon (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Harbour_Area_6.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  tsurumiRiver: {
    basePath: "/images/kirin/05-tsurumi-river-mouth",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "横浜市鶴見区の河口近くを流れる鶴見川の岸辺の風景",
    caption: "横浜市鶴見区、河口近くの鶴見川の岸辺。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Dandy1022 (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Tsurumi_riverbank.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  oldLighthouse: {
    basePath: "/images/kirin/06-yokohama-old-white-lighthouse",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "横浜港の桟橋の奥に建つ旧白灯台",
    caption: "横浜港の旧白灯台。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: 掬茶 (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Former_white_lighthouse,_Port_of_Yokohama.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
} satisfies Record<string, StoryImageSpec>;

export const KIRIN_STORY_DATA: MakerStoryData = {
  place: "kirin",
  shortPlace: "キリンビバレッジ",
  heroImage: KIRIN_PHOTOS.yokohamaCranes,
  ogImage: {
    url: "/images/kirin/01-yokohama-port-sunset-cranes.jpg",
    width: 2400,
    height: 1594,
    alt: KIRIN_PHOTOS.yokohamaCranes.alt,
  },
  hero: {
    eyebrow: "横浜・つくり手のものがたり",
    title: "色をつけない、という約束から始まった。",
    subtitle: "横浜／キリンビバレッジ",
    lead: "1928年、キリンブランド初の清涼飲料「キリンレモン」が横浜で生まれました。当時の清涼飲料は色のついたものがほとんどでしたが、キリンレモンは色をつけない無色透明の一本でした。売れ行きが伸びない時期も、その約束は守られ続けます。",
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
            "横浜は、港とともに育ってきた町です。夕方になると、港のクレーンが夕焼けの空にくっきりと浮かびます。",
            "キリンレモンが生まれたのは、この横浜の工場でした。のちに、日本初のペットボトル入り紅茶飲料「キリン 午後の紅茶」も、キリンから生まれます。",
            "身近な二本のドリンクの裏には、飲む人のことを考えた開発の人たちの工夫があります。",
          ],
        },
      ],
    },
    {
      tone: "deep",
      labelledBy: "kirin-chapter-1",
      blocks: [
        {
          kind: "chapterHead",
          id: "kirin-chapter-1",
          number: "01",
          title: "「人工色素は絶対に使用すべきではない」",
        },
        {
          kind: "figure",
          image: KIRIN_PHOTOS.returnableBottles,
          layout: "wide",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: [
            "1927年、キリンビールは清涼飲料の事業に入ることを決めました。目指したのは「健康を考えた、品質の高い清涼飲料」です。",
            "当時、日本で売られていた清涼飲料は、タール色素で色をつけた商品がほとんどでした。技術者からの「国民の健康を考え、人工色素は絶対に使用すべきではない」という提言を受け、のちに社長となる磯野長蔵は、色をつけない無色透明の清涼飲料を作ると決めます。",
            "開発を担当したのは、技術者の本城杢三でした。横浜工場の中に新しく建てられた清涼飲料工場の設計にも関わり、レシピの調合に打ち込みます。レモンの皮などから採った香料を選び、来る日も来る日も調合を重ねました。レシピが外に漏れないよう、鍵のかかった研究室で一人で作業を続けたといいます。",
            "透明さを引き立てるため、特別な砂を取り寄せて、当時はまだ難しかった透明のびんを作りました。ラベルの裏には「絶対ニ人工着色ヲ施サズ」と大きく印字され、1枚ずつ手作業で貼られました。",
            "1928年（昭和3年）3月16日、キリンレモンが誕生します。",
          ],
        },
        {
          kind: "facts",
          label: "つくり手の数字",
          items: [
            { number: "1928", suffix: "年", description: "キリンレモンが生まれた年" },
            { number: "1986", suffix: "年", description: "「キリン 午後の紅茶」が生まれた年" },
            { number: "1.5", suffix: "L", description: "発売当時の「午後の紅茶」のペットボトルの大きさ" },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "kirin-chapter-2",
      blocks: [
        {
          kind: "chapterHead",
          id: "kirin-chapter-2",
          number: "02",
          title: "売れなくても、色はつけなかった",
        },
        {
          kind: "figure",
          image: KIRIN_PHOTOS.yokohamaGate,
          layout: "wide",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: [
            "キリンレモンの品質は評価され、さまざまな賞を受けました。けれど当時は、色のついた清涼飲料が好まれていたこともあり、売れ行きは伸び悩みます。",
            "社内では「キリンレモンにも色をつけたらどうか」という意見が出ました。しかし磯野社長は、きっぱりと反対します。いつかは受け入れられる日が来るはずだと、色をつけないキリンレモンを守りました。",
            "戦争が終わっても、清涼飲料に砂糖は割り当てられず、やむをえず一部で人工甘味料を使う時期がありました。砂糖が自由に売られるようになると、1952年に人工甘味料を使わないことを復活させ、「純糖キリンレモン」として発売します。",
            "転機は1969年でした。人工甘味料のチクロの使用が禁止され、「キリンレモンはチクロを使っているのか」という問い合わせが相次ぎます。キリンは、もともと人工甘味料を使っていないことを広告などで伝えました。品質へのこだわりが広く伝わり、キリンレモンは工場が新しく必要になるほど売れたといいます。",
          ],
        },
        {
          kind: "seasons",
          heading: "キリンレモンと午後の紅茶の歩み",
          items: [
            { period: "1928年", title: "キリンレモン", description: "色をつけない無色透明の清涼飲料として誕生" },
            { period: "1952年", title: "純糖キリンレモン", description: "人工甘味料を使わないキリンレモンを発売" },
            {
              period: "1969年",
              title: "チクロの禁止",
              description: "人工甘味料を使っていないことが伝わり、売り上げが大きく伸びる",
            },
            {
              period: "1986年",
              title: "午後の紅茶",
              description: "日本初のペットボトル入り紅茶飲料として誕生",
              highlight: true,
            },
          ],
        },
      ],
    },
    {
      tone: "paper",
      labelledBy: "kirin-chapter-3",
      blocks: [
        {
          kind: "chapterHead",
          id: "kirin-chapter-3",
          number: "03",
          title: "冷めると、白くにごる紅茶",
        },
        {
          kind: "figure",
          image: KIRIN_PHOTOS.minatomiraiHarbour,
          layout: "wide",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: [
            "1980年代、1.5リットルのペットボトル入りの飲料が増えていました。当時のキリンビールの清涼飲料開発チームは、これまでにない1.5リットルのペットボトル入りのお茶の商品を作ろうと考えます。そこで候補に上がったのが、紅茶でした。",
            "家庭でアイスティーを作るのは、意外と手間がかかります。開発チームは、家でも手軽に飲める、本格的なおいしさのペットボトル入り紅茶を目指しました。",
            "ところが、紅茶には困った性質がありました。熱いときは透明でも、冷めると白くにごってしまうのです。時間がたってもにごらず、透き通った色が続く紅茶が必要でした。茶葉の選び方や抽出の方法を工夫し、あらゆることを試して、ついににごらない「クリアアイスティー製法」が生まれます。",
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "kirin-chapter-4",
      blocks: [
        {
          kind: "chapterHead",
          id: "kirin-chapter-4",
          number: "04",
          title: "イギリスの午後の習慣を、日本にも",
        },
        {
          kind: "figure",
          image: KIRIN_PHOTOS.tsurumiRiver,
          layout: "wide",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: [
            "商品名は、日本にも紅茶の本場イギリスの習慣を根付かせたいという思いから、イギリスの習慣「アフタヌーンティー」にちなんで「午後の紅茶」になりました。ラベルには、アフタヌーンティーの習慣を始めたとされるベッドフォード公爵夫人のイラストが描かれました。",
            "1986年（昭和61年）10月、1.5リットルのペットボトル入りストレートティーとして、「キリン 午後の紅茶」が発売されます。",
          ],
        },
        {
          kind: "spread",
          paragraphs: [
            "1988年には缶が発売され、同じ年にミルクティー、翌年にレモンティーが加わりました。1996年には、持ち歩きやすい500mlのペットボトルが登場します。",
            "キリンビバレッジのブランドマネージャー、田代美帆さんは、この製法についてこう話しています。",
          ],
          image: KIRIN_PHOTOS.oldLighthouse,
          aspectRatio: "4 / 3",
        },
        {
          kind: "quote",
          quote: "「キリン独自の製法であるクリアアイスティー製法が実現しなかったら、ペットボトルの形状にはできなかったと思います。」",
          speaker: "キリンビバレッジ 田代美帆さん",
          sourceLabel: "出典：キリンジャーナル 2022年10月28日",
          sourceHref: KIRIN_JOURNAL_2022_URL,
        },
      ],
    },
  ],
  drinksChapter: {
    number: "05",
    title: "キリンビバレッジのドリンク",
    lead: "キリンレモンや午後の紅茶、小岩井のジュースなど、キリンビバレッジのドリンクを並べました。集まりのテーブルに、昔から親しまれてきた一本をどうぞ。",
    showcaseLabel: "キリンビバレッジのドリンク",
    columns: 4,
  },
  sources: [
    {
      label: "キリンジャーナル（2026年3月16日）「キリン初の清涼飲料 キリンレモンが守り続けた品質本位」",
      href: "https://www.kirin.co.jp/journal/others/stories/20260316_01",
    },
    {
      label: "キリンジャーナル（2024年6月18日）「商品ブランドの歴史：キリン 午後の紅茶」",
      href: "https://www.kirin.co.jp/journal/others/stories/20240618_01/",
    },
    {
      label: "キリンジャーナル（2022年10月28日）",
      href: KIRIN_JOURNAL_2022_URL,
    },
  ],
  photoCredits: [
    { subject: "ヒーロー（夕焼けの横浜港とクレーン）", ...KIRIN_PHOTOS.yokohamaCranes.credit },
    { subject: "第1章（キリンレモンなどのリターナブルびん）", ...KIRIN_PHOTOS.returnableBottles.credit },
    { subject: "第2章（キリンビール横浜工場の門）", ...KIRIN_PHOTOS.yokohamaGate.credit },
    { subject: "第3章（横浜港の港のあたり）", ...KIRIN_PHOTOS.minatomiraiHarbour.credit },
    { subject: "第4章（鶴見川の岸辺）", ...KIRIN_PHOTOS.tsurumiRiver.credit },
    { subject: "第4章の補助（横浜港の旧白灯台）", ...KIRIN_PHOTOS.oldLighthouse.credit },
  ],
  derivativeNotice:
    "※CC BY-SA ライセンスの写真（キリンレモンなどのリターナブルびん／キリンビール横浜工場の門／横浜港の港のあたり／鶴見川の岸辺／横浜港の旧白灯台）はリサイズおよび WebP 変換を行って掲載しており、加工画像にもそれぞれ同一のライセンス（CC BY-SA 3.0 / CC BY-SA 4.0）が適用されます。掲載写真は横浜の風景やビール工場の門であり、現在のキリンビバレッジの清涼飲料工場を撮影したものではありません。",
};
