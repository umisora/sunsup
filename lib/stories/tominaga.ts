import type { StoryImageSpec } from "@/design-system";
import type { MakerStoryData } from "./types";

const WIDTHS = [640, 960, 1280, 1600] as const;
const HERO_WIDTHS = [320, 480, 640, 960, 1280, 1600] as const;

const KOBE_NP_LONGSELLER_URL = "http://www.kobe-np.co.jp/rentoku/bizplus/longseller/201305/0009089437.shtml";
const KOBE_NP_KIGYOKENKYU_URL = "http://www.kobe-np.co.jp/rentoku/bizplus/kigyokenkyu/201808/0011523418.shtml";

export const TOMINAGA_PHOTOS = {
  kaigandoriDusk: {
    basePath: "/images/tominaga/01-kyukyoryuchi-kaigandori-dusk",
    widths: HERO_WIDTHS,
    width: 1600,
    height: 1200,
    alt: "夕暮れの神戸旧居留地、石造りの建物と明かりのともる海岸通りの街並み",
    caption: "夕暮れの神戸旧居留地、海岸通り。",
    position: "48% 54%",
    credit: {
      creditText: "Photo: inunami (CC BY 2.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Kyukyoryuchi,_Kobe_buildings_20221209165539.jpg",
      licenseName: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
  },
  kobePort: {
    basePath: "/images/tominaga/02-kobe-port-harbour-view",
    widths: WIDTHS,
    width: 1600,
    height: 1112,
    alt: "神戸ポートタワーから見下ろした神戸港のあたりと街並み",
    caption: "神戸ポートタワーから見た、港のあたり。",
    position: "50% 48%",
    credit: {
      creditText: "Photo: Zairon (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Kobe_Kobe_Port_Tower_Blick_auf_die_Harbour_Area_16.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  nakamachi: {
    basePath: "/images/tominaga/03-kyukyoryuchi-nakamachi-street",
    widths: WIDTHS,
    width: 1600,
    height: 1066,
    alt: "石造りの洋風建築と街路樹が並ぶ神戸旧居留地の仲町通り",
    caption: "神戸旧居留地の仲町通り。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: 663highland (CC BY 2.5 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Former_Foreign_Settlement_of_Kobe_Hyogo_Japan_A1_01bs3450.jpg",
      licenseName: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5",
    },
  },
  akashimachi: {
    basePath: "/images/tominaga/04-kyukyoryuchi-akashimachi-facade",
    widths: WIDTHS,
    width: 1600,
    height: 1066,
    alt: "石造りの重厚な建物が建つ神戸旧居留地の明石町通り",
    caption: "旧居留地の明石町通り。",
    position: "50% 48%",
    credit: {
      creditText: "Photo: 663highland (CC BY 2.5 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Akashimachi_street02s3200.jpg",
      licenseName: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5",
    },
  },
  historicBuilding: {
    basePath: "/images/tominaga/05-kaigandori-historic-building",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "神戸の海岸通りに残る洋風の石造りの建物",
    caption: "海岸通りに残る、石造りの建物。",
    position: "50% 48%",
    credit: {
      creditText: "Photo: DVMG (CC BY 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Hatobacho_-_panoramio_(4).jpg",
      licenseName: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
  },
  kaigandoriStreet: {
    basePath: "/images/tominaga/06-kaigandori-street",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "歴史ある建物と現代のビルが並ぶ神戸の海岸通り",
    caption: "神戸の海岸通り。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: DVMG (CC BY 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Kaigandori_-_panoramio_(3).jpg",
      licenseName: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
  },
} satisfies Record<string, StoryImageSpec>;

export const TOMINAGA_STORY_DATA: MakerStoryData = {
  place: "tominaga",
  shortPlace: "富永貿易",
  heroImage: TOMINAGA_PHOTOS.kaigandoriDusk,
  ogImage: {
    url: "/images/tominaga/01-kyukyoryuchi-kaigandori-dusk.jpg",
    width: 2400,
    height: 1800,
    alt: TOMINAGA_PHOTOS.kaigandoriDusk.alt,
  },
  hero: {
    eyebrow: "神戸市・つくり手のものがたり",
    title: "安くても、中身はごまかさない。",
    subtitle: "神戸市／富永貿易",
    lead: "港町・神戸で、富永貿易は1923年に青果物の輸出から始まりました。円高で輸出が立ちゆかなくなったあと、会社は輸入へ、そして飲料づくりへと舵を切ります。1994年に生まれた「神戸居留地」は、広告を出さないことで価格を抑えながら、中身の品質にこだわったブランドです。",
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
            "神戸の旧居留地には、石造りの洋館や、明かりのともる窓が並ぶ建物がいまも残っています。",
            "富永貿易は、この神戸で100年以上続いてきた貿易商社です。青果物の輸出から始まり、時代の変化に合わせて、缶の輸入や飲料の企画へと仕事を広げてきました。",
            "スーパーの棚で見かける「神戸居留地」の缶には、港町の商社が歩んできた道のりが重なっています。",
          ],
        },
      ],
    },
    {
      tone: "deep",
      labelledBy: "tominaga-chapter-1",
      flushTop: true,
      blocks: [
        {
          kind: "figure",
          image: TOMINAGA_PHOTOS.kobePort,
          layout: "full",
          blendBottom: true,
        },
        {
          kind: "chapterHead",
          id: "tominaga-chapter-1",
          number: "01",
          title: "淡路島の玉ねぎを、海の向こうへ",
        },
        {
          kind: "prose",
          paragraphs: [
            "1923年（大正12年）5月、初代社長の富永壽吉が、東南アジアへの青果物と海産物の輸出を目的に「富永壽吉商店」を創業しました。淡路島産の玉ねぎやカボチャなどを輸出していたといいます。",
            "1949年（昭和24年）には株式会社になり、名前を富永貿易株式会社と改めました。",
          ],
        },
        {
          kind: "facts",
          label: "つくり手の数字",
          items: [
            { number: "1923", suffix: "年", description: "富永壽吉商店が神戸で創業した年" },
            { number: "1994", suffix: "年", description: "オリジナルブランド「神戸居留地」を発売した年" },
            {
              number: "40〜50",
              suffix: "円",
              segments: [
                { text: "40", kind: "number" },
                { text: "〜", kind: "unit" },
                { text: "50", kind: "number" },
                { text: "円", kind: "unit" },
              ],
              description: "発売当時、「神戸居留地」が店頭に並んだ価格",
            },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "tominaga-chapter-2",
      blocks: [
        {
          kind: "chapterHead",
          id: "tominaga-chapter-2",
          number: "02",
          title: "円高で、輸出から輸入へ",
        },
        {
          kind: "figure",
          image: TOMINAGA_PHOTOS.nakamachi,
          layout: "wide",
          aspectRatio: "3 / 2",
        },
        {
          kind: "prose",
          paragraphs: [
            "大きな転機は、1985年（昭和60年）のプラザ合意でした。急激な円高で輸出が立ちゆかなくなり、富永貿易は輸入に力を入れます。",
            "目をつけたのは、台湾や韓国で安く手に入る飲料用の缶でした。1987年には、韓国の製缶会社から空き缶の輸入を始めています。缶は、国内の飲料メーカーに材料として卸されました。",
          ],
        },
        {
          kind: "seasons",
          heading: "神戸居留地ができるまで",
          items: [
            { period: "1923年", title: "創業", description: "神戸で青果物と海産物の輸出を始める" },
            { period: "1985年", title: "円高", description: "プラザ合意で輸出が難しくなり、輸入へ移る" },
            { period: "1987年", title: "缶の輸入", description: "韓国から飲料用の空き缶を輸入し始める" },
            {
              period: "1994年",
              title: "神戸居留地",
              description: "オリジナルブランドの飲料を発売する",
              highlight: true,
            },
          ],
        },
      ],
    },
    {
      tone: "paper",
      labelledBy: "tominaga-chapter-3",
      blocks: [
        {
          kind: "chapterHead",
          id: "tominaga-chapter-3",
          number: "03",
          title: "旧居留地の名をつけた、缶ウーロン茶",
        },
        {
          kind: "figure",
          image: TOMINAGA_PHOTOS.akashimachi,
          layout: "wide",
          aspectRatio: "3 / 2",
        },
        {
          kind: "prose",
          paragraphs: [
            "1994年（平成6年）4月、富永貿易は190グラム入りの缶ウーロン茶を発売しました。ブランド名は、当時本社があった「神戸居留地」から取られています。当時はサントリーと伊藤園が市場を押さえていて、勝ち目はないように見えました。",
            "ただ、価格はとても安いものでした。広告宣伝はせず、大手の半額の40〜50円で店頭に並びます。当時の会長、富永彰良さんはこう話しています。",
          ],
        },
        {
          kind: "quote",
          quote: "「安いだけでは怪しいので、茶葉は１、２級の高級品に限定し、高価な鉄観音茶も多く使った」",
          speaker: "富永貿易 富永彰良会長",
          sourceLabel: "出典：神戸新聞NEXT「ひょうごのロングセラー（１３１）缶飲料『神戸居留地』」2013年5月15日",
          sourceHref: KOBE_NP_LONGSELLER_URL,
        },
        {
          kind: "prose",
          paragraphs: [
            "「神戸居留地」の商品は、国内の協力工場に製造を委託して作られています。海外の手ごろな原料を輸入することと、広告・宣伝費を使わないことで費用を抑え、買いやすい価格を保っています。",
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "tominaga-chapter-4",
      blocks: [
        {
          kind: "chapterHead",
          id: "tominaga-chapter-4",
          number: "04",
          title: "老舗でも、ベンチャーの気持ちで",
        },
        {
          kind: "figure",
          image: TOMINAGA_PHOTOS.historicBuilding,
          layout: "wide",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: [
            "缶の輸入から始まった飲料の仕事は、やがて富永貿易の主力事業に育ちました。スーパーのプライベートブランド商品の企画も舞い込むようになったといいます。",
            "2006年には、宝酒造から「パーラーシリーズ」の飲料の商標などを譲り受けました。アーマッドティーなど、海外のブランドを日本に届ける仕事も続けています。",
          ],
        },
        {
          kind: "spread",
          paragraphs: [
            "2023年5月、富永貿易は創業100周年を迎えました。社長の富永昌平さんは、これからの会社についてこう話しています。",
          ],
          image: TOMINAGA_PHOTOS.kaigandoriStreet,
          aspectRatio: "4 / 3",
        },
        {
          kind: "quote",
          quote: "「老舗と言われるようになっても、ベンチャー精神を大切にしています。新しいことにチャレンジしたい仲間と一緒に働きたいですね」",
          speaker: "富永貿易 富永昌平社長",
          sourceLabel: "出典：神戸新聞NEXT「学生が聞く ひょうご企業研究（９）富永貿易」2018年8月",
          sourceHref: KOBE_NP_KIGYOKENKYU_URL,
        },
      ],
    },
  ],
  drinksChapter: {
    number: "05",
    title: "富永貿易のドリンク",
    lead: "神戸居留地のサイダーや果汁100％のジュース、神戸茶房のお茶など、富永貿易のドリンクを並べました。集まりのテーブルに、気軽に並べられる一本をどうぞ。",
    showcaseLabel: "富永貿易のドリンク",
    columns: 4,
  },
  sources: [
    { label: "富永貿易「沿革・歴史」", href: "https://tominaga.co.jp/company/history.html" },
    { label: "富永貿易 創業100周年", href: "https://www.tominaga.co.jp/100th" },
    {
      label: "神戸新聞NEXT「学生が聞く ひょうご企業研究（９）富永貿易」（2018年8月）",
      href: KOBE_NP_KIGYOKENKYU_URL,
    },
    {
      label: "神戸新聞NEXT「ひょうごのロングセラー（１３１）缶飲料『神戸居留地』」（2013年5月15日）",
      href: KOBE_NP_LONGSELLER_URL,
    },
    {
      label: "日本語版Wikipedia「神戸居留地」",
      href: "https://ja.wikipedia.org/wiki/%E7%A5%9E%E6%88%B8%E5%B1%85%E7%95%99%E5%9C%B0",
    },
  ],
  photoCredits: [
    { subject: "ヒーロー（夕暮れの旧居留地、海岸通り）", ...TOMINAGA_PHOTOS.kaigandoriDusk.credit },
    { subject: "第1章（神戸ポートタワーから見た港）", ...TOMINAGA_PHOTOS.kobePort.credit },
    { subject: "第2章（旧居留地の仲町通り）", ...TOMINAGA_PHOTOS.nakamachi.credit },
    { subject: "第3章（旧居留地・明石町通り）", ...TOMINAGA_PHOTOS.akashimachi.credit },
    { subject: "第4章（海岸通りの石造りの建物）", ...TOMINAGA_PHOTOS.historicBuilding.credit },
    { subject: "第4章の補助（海岸通り）", ...TOMINAGA_PHOTOS.kaigandoriStreet.credit },
  ],
  derivativeNotice:
    "※CC BY-SA ライセンスの写真（神戸ポートタワーから見た港）はリサイズおよび WebP 変換を行って掲載しており、加工画像にも同一のライセンス（CC BY-SA 4.0）が適用されます。掲載写真はすべて神戸旧居留地および神戸港周辺の風景であり、富永貿易の本社や協力工場を撮影したものではありません。",
};
