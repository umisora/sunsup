import type { StoryImageSpec } from "@/design-system";
import type { MakerStoryData } from "./types";

const WIDTHS = [640, 960, 1280, 1600] as const;
const WIDTHS_1280 = [640, 960, 1280] as const;
const HERO_WIDTHS = [320, 480, 640, 960, 1280, 1600] as const;

const MESITSU_URL = "https://www.hotpepper.jp/mesitsu/entry/masaki-nagaya/2019-00105";

export const POKKA_SAPPORO_PHOTOS = {
  yoroDownLine: {
    basePath: "/images/pokka-sapporo/01-yoro-service-area-down-line",
    widths: HERO_WIDTHS,
    width: 1600,
    height: 1200,
    alt: "山を背に売店の建物が並ぶ、名神高速道路・養老サービスエリア下り線の風景",
    caption: "名神高速道路の、養老サービスエリア下り線。",
    position: "46% 42%",
    credit: {
      creditText: "Photo: Lombroso (Public domain / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Yoro_Service_Area_(down_line).jpg",
      licenseName: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    },
  },
  ribbonBottles: {
    basePath: "/images/pokka-sapporo/04-ribbon-returnable-bottles",
    widths: WIDTHS_1280,
    width: 1280,
    height: 960,
    alt: "リボンシトロンなどリボンブランドの清涼飲料のリターナブルびんが並ぶ写真",
    caption: "リボンシトロンなど、リボンブランドの清涼飲料のリターナブルびん。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: 栗原 岳 (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Ribbon.bottles.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      note: "※1909年当時のびんではありません",
    },
  },
  yoroWinter: {
    basePath: "/images/pokka-sapporo/03-yoro-service-area-winter",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "冬に雪の残る養老サービスエリアの風景",
    caption: "養老サービスエリア。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: inazakira (CC BY-SA 2.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Yoro_Service_Area_(5380997598).jpg",
      licenseName: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
      note: "※上り線・下り線の記載がない養老サービスエリアの写真です",
    },
  },
  vendingMachine: {
    basePath: "/images/pokka-sapporo/02-pokka-sapporo-vending-machine",
    widths: WIDTHS,
    width: 1600,
    height: 2134,
    alt: "ポッカコーヒーやお茶などが並ぶ白いポッカサッポロの自動販売機",
    caption: "ポッカコーヒーなどが並ぶ、ポッカサッポロの自動販売機。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Tokumeigakarinoaoshima (CC0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Pokka_sapporo_vending_machine.JPG",
      licenseName: "CC0",
      licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      note: "※撮影場所の記載はありません",
    },
  },
  yoro2017: {
    basePath: "/images/pokka-sapporo/05-yoro-service-area-2017",
    widths: WIDTHS,
    width: 1600,
    height: 1066,
    alt: "売店が並ぶ名神高速道路・養老サービスエリア下り線",
    caption: "養老サービスエリア下り線。",
    position: "50% 48%",
    credit: {
      creditText: "Photo: Taka1 (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:%E9%A4%8A%E8%80%81%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9%E3%82%A8%E3%83%AA%E3%82%A2%E4%B8%8B%E3%82%8A.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
} satisfies Record<string, StoryImageSpec>;

export const POKKA_SAPPORO_STORY_DATA: MakerStoryData = {
  place: "pokka-sapporo",
  shortPlace: "ポッカサッポロ",
  heroImage: POKKA_SAPPORO_PHOTOS.yoroDownLine,
  ogImage: {
    url: "/images/pokka-sapporo/01-yoro-service-area-down-line.jpg",
    width: 2272,
    height: 1704,
    alt: POKKA_SAPPORO_PHOTOS.yoroDownLine.alt,
  },
  hero: {
    eyebrow: "名古屋・つくり手のものがたり",
    title: "寒い日のサービスエリアで、ひらめいた。",
    subtitle: "名古屋／ポッカサッポロフード&ビバレッジ",
    lead: "1969年、名神高速道路のサービスエリアで、ポッカの創業者はある光景を目にしました。寒い中、冷たいびん入りの飲み物を飲むトラックの運転手たちです。そこから、車の中でも飲める缶入りコーヒーと、夏は冷たく冬は温かく売れる自販機の物語が始まります。",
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
            "養老サービスエリアの下り線には、売店の建物が並んでいます。長い運転の途中で、ひと息つく場所です。",
            "ポッカコーヒーの缶に描かれた顔は、長く親しまれてきました。その始まりには、寒い日のサービスエリアでの、ひとつのひらめきがありました。",
            "ポッカは名古屋で生まれた会社です。レモンの会社として始まり、缶コーヒーと自販機で大きく育ちました。",
          ],
        },
      ],
    },
    {
      tone: "deep",
      labelledBy: "pokka-sapporo-chapter-1",
      blocks: [
        {
          kind: "chapterHead",
          id: "pokka-sapporo-chapter-1",
          number: "01",
          title: "レモンの会社から始まった",
        },
        {
          kind: "figure",
          image: POKKA_SAPPORO_PHOTOS.ribbonBottles,
          layout: "inset",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: [
            "1957年（昭和32年）、ニッカレモン株式会社が設立されました。この年、びん入りレモン（のちの「ポッカレモン」）が発売されます。1963年には、名古屋工場ができました。",
            "一方、1909年には、大日本麦酒から清涼飲料水「シトロン」（のちの「リボン シトロン」）が発売されています。2013年、ポッカとサッポロ飲料が一緒になり、ポッカサッポロフード&ビバレッジとして事業を始めました。",
          ],
        },
        {
          kind: "facts",
          label: "つくり手の数字",
          items: [
            { number: "1972", suffix: "年", description: "缶入りの「ポッカコーヒー」が発売された年" },
            { number: "55", suffix: "度", description: "ホットの缶コーヒーの飲みごろとして選ばれた温度" },
            { number: "190", suffix: "ml", description: "ポッカコーヒーに選ばれた缶の大きさ" },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "pokka-sapporo-chapter-2",
      blocks: [
        {
          kind: "chapterHead",
          id: "pokka-sapporo-chapter-2",
          number: "02",
          title: "冷たいびんを手にした、運転手たち",
        },
        {
          kind: "figure",
          image: POKKA_SAPPORO_PHOTOS.yoroWinter,
          layout: "wide",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: [
            "缶入りの「ポッカコーヒー」は、旧ポッカコーポレーションの創業者、谷田利景が1969年（昭和44年）に、車で名神高速道路を走っていたときに考えたものだと、ポッカサッポロの平岡隆志さんは話しています。",
            "寒い日でした。運転手が眠気を訴え、「コーヒーが飲みたい」と言ったので、岐阜県の養老サービスエリア（下り線）に立ち寄ります。当時、温かいコーヒーはサービスエリアのレストランでしか飲めず、店の前には長い列ができていました。一杯のコーヒーを飲むために、30分もかかったそうです。",
            "ふと車の外を見ると、寒さに震えながら、冷たいびん入りの飲み物を飲むトラックの運転手が大勢いました。当時は、冷たいびん入りの飲み物しかなかったのです。",
          ],
        },
        {
          kind: "quote",
          quote: "「車の中で飲める缶入りコーヒーを作って、夏は冷やして冬は温めて売ろう！」",
          speaker: "創業者 谷田利景の考えを伝えた平岡隆志さん",
          sourceLabel: "出典：メシ通「ホット＆コールド自販機」を普及させたのはPOKKAだった 2019年",
          sourceHref: MESITSU_URL,
        },
        {
          kind: "prose",
          paragraphs: ["すぐに研究所に開発が指示されました。"],
        },
      ],
    },
    {
      tone: "paper",
      labelledBy: "pokka-sapporo-chapter-3",
      blocks: [
        {
          kind: "chapterHead",
          id: "pokka-sapporo-chapter-3",
          number: "03",
          title: "飲み比べて見つけた、55度",
        },
        {
          kind: "spread",
          paragraphs: [
            "昭和40年代、コーヒーは喫茶店でしか飲めないものでした。開発では、喫茶店の本格的な味を目指して、砂糖やミルクの量、温度などを何度も試したといいます。",
            "当時の喫茶店で出されるコーヒーは、およそ120mlでした。缶に入れるものとしては、これより多いほうがよいと判断し、190mlの缶が選ばれます。",
            "いちばん難しかったのは、温度でした。手で持っても、口をつけても熱すぎず、おいしく飲める温度を見つける必要があります。温度を少しずつ変えて、実際に飲み比べていきました。",
            "そうして見つかったのが、55度です。この温度は、いまも変わっていないといいます。",
          ],
          image: POKKA_SAPPORO_PHOTOS.vendingMachine,
          aspectRatio: "3 / 4",
        },
        {
          kind: "prose",
          paragraphs: [
            "こうして1972年（昭和47年）、ポッカコーヒーが発売されました。それまでの缶コーヒーは、乳固形分の割合が高い「乳飲料」という規格でした。ポッカコーヒーは、コーヒー5グラム以上という「コーヒー規格」の缶コーヒーとして、国内で初めて発売されたものです。",
          ],
        },
        {
          kind: "seasons",
          heading: "ポッカコーヒーができるまで",
          items: [
            { period: "1969年", title: "ひらめき", description: "養老サービスエリアで、缶入りコーヒーを思いつく" },
            { period: "開発中", title: "味づくり", description: "喫茶店の味を目指して、砂糖やミルクの量を試す" },
            { period: "開発中", title: "55度", description: "飲み比べて、ホットの飲みごろの温度を見つける" },
            {
              period: "1972年",
              title: "発売",
              description: "缶入りの「ポッカコーヒー」が発売される",
              highlight: true,
            },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "pokka-sapporo-chapter-4",
      blocks: [
        {
          kind: "chapterHead",
          id: "pokka-sapporo-chapter-4",
          number: "04",
          title: "夏は冷たく、冬は温かく",
        },
        {
          kind: "figure",
          image: POKKA_SAPPORO_PHOTOS.yoro2017,
          layout: "wide",
          aspectRatio: "3 / 2",
        },
        {
          kind: "prose",
          paragraphs: [
            "ポッカコーヒーとほぼ同じ時期に、冷温式の自販機の開発も進められました。谷田氏は自分で電機メーカーを回って開発を頼みましたが、ほとんど関心を持ってもらえませんでした。",
            "その中で、ただ一社、谷田氏の考えに共感したのが三共電器（現・サンデン）でした。熱のもとを何にするか、温度のむらをどうなくすか。課題は山積みでしたが、技術者たちが取り組み、1973年（昭和48年）の夏に冷温式自販機の販売にこぎつけます。",
            "冷たい飲み物と温かい飲み物を同時に売れるホット＆コールド自販機ができたのは、その5年後の1978年でした。",
          ],
        },
        {
          kind: "quote",
          quote: "「コーヒーは温めても冷やしても飲めるので1年中売れる」",
          speaker: "創業者 谷田利景の考え",
          sourceLabel: "出典：メシ通 2019年",
          sourceHref: MESITSU_URL,
        },
        {
          kind: "prose",
          paragraphs: [
            "缶に描かれた顔は、1973年、冷温式自販機での販売をきっかけに描かれるようになりました。モデルはいないそうです。",
          ],
        },
      ],
    },
  ],
  drinksChapter: {
    number: "05",
    title: "ポッカサッポロのドリンク",
    lead: "ポッカコーヒーやリボンナポリン、かごしま知覧紅茶など、ポッカサッポロのドリンクを並べました。集まりの休憩に、温かい缶コーヒーやお茶をどうぞ。",
    showcaseLabel: "ポッカサッポロのドリンク",
    columns: 4,
  },
  sources: [
    { label: "ポッカサッポロ「会社概要・事業内容など」", href: "https://www.pokkasapporo-fb.jp/company/info/" },
    {
      label: "メシ通（2019年12月18日）「『ホット＆コールド自販機』を普及させたのはPOKKAだった」",
      href: MESITSU_URL,
    },
  ],
  photoCredits: [
    { subject: "ヒーロー（養老サービスエリア下り線）", ...POKKA_SAPPORO_PHOTOS.yoroDownLine.credit },
    { subject: "第1章（リボンブランドのリターナブルびん）", ...POKKA_SAPPORO_PHOTOS.ribbonBottles.credit },
    { subject: "第2章（養老サービスエリア）", ...POKKA_SAPPORO_PHOTOS.yoroWinter.credit },
    { subject: "第3章（ポッカサッポロの自動販売機）", ...POKKA_SAPPORO_PHOTOS.vendingMachine.credit },
    { subject: "第4章（養老サービスエリア下り線）", ...POKKA_SAPPORO_PHOTOS.yoro2017.credit },
  ],
  derivativeNotice:
    "※CC BY-SA ライセンスの写真（養老サービスエリア／リボンブランドのリターナブルびん／養老サービスエリア下り線）はリサイズおよび WebP 変換を行って掲載しており、加工画像にもそれぞれ同一のライセンス（CC BY-SA 2.0 / CC BY-SA 4.0）が適用されます。名古屋工場の外観写真ではありません。",
};
