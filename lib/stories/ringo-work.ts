import type { StoryImageSpec } from "@/design-system";
import type { MakerStoryData } from "./types";

const WIDTHS = [640, 960, 1280, 1600] as const;

const SHUN_GATE_URL = "https://shun-gate.com/roots/roots_19/";

export const RINGO_WORK_PHOTOS = {
  ohashiBridge: {
    basePath: "/images/ringo-work/01-tsugaru-ringo-ohashi-iwaki-river",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "岩木山を背に、弘前市と板柳町の境を流れる岩木川にかかる津軽りんご大橋",
    caption: "弘前市と板柳町の境、岩木川にかかる津軽りんご大橋。",
    position: "35% 48%",
    credit: {
      creditText: "Photo: Yauchi (CC0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Tsugaru-Ringo-Ohashi_Bridge_241013.jpg",
      licenseName: "CC0",
      licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    },
  },
  orchardIwaki: {
    basePath: "/images/ringo-work/02-apple-orchard-mt-iwaki-autumn",
    widths: WIDTHS,
    width: 1600,
    height: 900,
    alt: "岩木山を背に赤いりんごが実る、津軽の秋のりんご園（弘前市で撮影）",
    caption: "岩木山のふもとに広がる、津軽の秋のりんご園（弘前市で撮影）。",
    position: "52% 45%",
    thumbSrc: "/images/ringo-work/02-apple-orchard-mt-iwaki-autumn-160.webp",
    credit: {
      creditText: "Photo: 掬茶 (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Apple_orchard_and_Mt._Iwaki,_autumn_2018.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      note: "※同じ津軽地域の隣市・弘前市で撮影された写真（板柳町ではありません）",
    },
  },
  fujiRed: {
    basePath: "/images/ringo-work/03-hirosaki-fuji-apples-red",
    widths: WIDTHS,
    width: 1600,
    height: 922,
    alt: "秋の畑で赤く実る津軽のりんご・ふじ（弘前市岩木で撮影）",
    caption: "赤く実った津軽のりんご（弘前市岩木で撮影）。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: あおもりくま (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Malus_domestica_Fuji_Apple_Hirosaki_Aomori_Japan_20161016c.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      note: "※同じ津軽地域の隣市・弘前市で撮影された写真（板柳町ではありません）",
    },
  },
  appleBlossoms: {
    basePath: "/images/ringo-work/04-apple-branch-blossoms-iwaki",
    widths: WIDTHS,
    width: 1600,
    height: 1072,
    alt: "残雪の岩木山を背に5月の白い花を咲かせる津軽のりんごの枝（弘前市で撮影）",
    caption: "5月、りんごの花と岩木山（弘前市で撮影）。",
    position: "50% 45%",
    credit: {
      creditText: "Photo: 岩浪陸 (CC BY 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:An_apple_branch_with_Mount_Iwaki_in_the_background.jpg",
      licenseName: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
      note: "※同じ津軽地域の隣市・弘前市で撮影された写真（板柳町ではありません）",
    },
  },
  earlySpring: {
    basePath: "/images/ringo-work/05-iwaki-apple-orchards-early-spring",
    widths: WIDTHS,
    width: 1600,
    height: 1048,
    alt: "雪の残る初春の津軽のりんご畑と岩木山（弘前市で撮影）",
    caption: "雪の残る初春の津軽のりんご畑と岩木山（弘前市で撮影）。",
    position: "50% 45%",
    credit: {
      creditText: "Photo: あおもりくま (CC BY-SA 3.0 / Wikimedia Commons)",
      commonsUrl:
        "https://commons.wikimedia.org/wiki/File:%E5%B2%A9%E6%9C%A8%E5%B1%B1%E3%81%A8%E3%82%8A%E3%82%93%E3%81%94%E7%95%91%EF%BC%88%E5%88%9D%E6%98%A5%EF%BC%89IMG_9116_stitch.jpg",
      licenseName: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      note: "※同じ津軽地域の隣市・弘前市で撮影された写真（板柳町ではありません）",
    },
  },
  dobuchiCanal: {
    basePath: "/images/ringo-work/06-dobuchi-canal-apple-orchards",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "岩木山を背にりんご畑のわきを流れる土淵堰（弘前市周辺で撮影）",
    caption: "りんご畑のわきを流れる土淵堰と岩木山（弘前市周辺で撮影）。",
    position: "50% 44%",
    credit: {
      creditText: "Photo: Indiana jo (CC0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:%E5%9C%9F%E6%B7%B5%E5%A0%B001.jpg",
      licenseName: "CC0",
      licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      note: "※同じ津軽地域の弘前市周辺で撮影された写真（板柳町ではありません）",
    },
  },
} satisfies Record<string, StoryImageSpec>;

export const RINGO_WORK_STORY_DATA: MakerStoryData = {
  place: "ringo-work",
  shortPlace: "板柳町",
  heroImage: RINGO_WORK_PHOTOS.orchardIwaki,
  ogImage: {
    url: "/images/ringo-work/02-apple-orchard-mt-iwaki-autumn.jpg",
    width: 2400,
    height: 1350,
    alt: RINGO_WORK_PHOTOS.orchardIwaki.alt,
  },
  hero: {
    eyebrow: "青森県板柳町・産地とつくり手",
    title: "木の上で熟すまで待った、りんごのジュース。",
    subtitle: "青森県板柳町／りんごワーク研究所",
    lead: "岩木川と十川にはさまれた津軽の平野に、板柳町があります。田んぼよりもりんご畑が広いこの町で、りんごワーク研究所は、木の上で熟したりんごだけを選んできました。皮から種まで丸ごと搾った一本に、町のりんごへの思いが詰まっています。",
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
            "板柳町は、青森県の西、津軽平野のまんなかにあります。西を岩木川、東を十川が流れ、町のほとんどは平らな土地です。川が運んできた土が積もり、りんご園と水田に向いた豊かな平野ができました。",
            "5月中旬、岩木山にまだ白い雪が残るころ、りんご園には花が咲き、あたりが甘い香りに包まれます。秋には、丹精したりんごが真っ赤に色づきます。",
            "この町のりんご畑は、田んぼよりも広いのです。",
          ],
        },
      ],
    },
    {
      tone: "deep",
      labelledBy: "ringo-work-chapter-1",
      flushTop: true,
      blocks: [
        {
          kind: "figure",
          image: RINGO_WORK_PHOTOS.ohashiBridge,
          layout: "full",
          blendBottom: true,
        },
        {
          kind: "chapterHead",
          id: "ringo-work-chapter-1",
          number: "01",
          title: "苗木3本から始まった、りんごの町",
        },
        {
          kind: "prose",
          paragraphs: [
            "青森県のりんごの歴史は、明治8年（1875年）に始まります。当時の内務省から、アメリカ産の苗木3本が配られました。その翌年、板柳町でも試験栽培が始まりました。板柳町は、そのとき北津軽郡で唯一、苗木を受け取った土地だったといいます。",
            "栽培の研究と努力が重ねられ、明治30年代にかけて、りんごを育てる人は増え続けました。いまでは、町の面積41.88平方キロメートルのほとんどが平地で、その多くがりんご園と水田です。平成30年のデータでは、りんごの栽培面積は1256ヘクタール。田んぼの1130ヘクタールを上回ります。",
            "津軽りんご市場の副社長・石戸谷繁さんは、この土地のよさをこう説明しています。岩木川があふれて土が積み重なったことで、土の栄養が多くなり、りんごの実を大きく育てる。昼と夜の寒暖差が大きいので実が引き締まり、甘いりんごが育つ、と。",
          ],
        },
        {
          kind: "facts",
          items: [
            { number: "3", suffix: "本", description: "明治8年、青森県に配られたアメリカ産りんごの苗木の数" },
            { number: "1256", suffix: "ha", description: "板柳町のりんごの栽培面積（平成30年）。田んぼの1130haより広い" },
            { prefix: "昭和", number: "63", suffix: "年", description: "完熟アップルジュースが完成した年" },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "ringo-work-chapter-2",
      blocks: [
        {
          kind: "chapterHead",
          id: "ringo-work-chapter-2",
          number: "02",
          title: "「完熟りんご100%のジュースを作りたくて」",
        },
        {
          kind: "figure",
          image: RINGO_WORK_PHOTOS.fujiRed,
          layout: "wide",
          aspectRatio: "16 / 10",
        },
        {
          kind: "prose",
          paragraphs: [
            "板柳町には、りんごのテーマパークのような「板柳町ふるさとセンター」があります。りんご狩りを楽しめる果樹園やコテージ、レストランに産直のショップがあり、温泉も楽しめます。りんごの資料室もあります。ここを運営しているのが、りんごワーク研究所です。",
            "この研究所が生み出したのが、「完熟アップルジュース」です。板柳町長で、りんごワーク研究所の理事長でもある舘岡一郎さんは、こう振り返っています。",
          ],
        },
        {
          kind: "quote",
          quote:
            "「このジュースが完成したのは昭和63年のこと。当時りんごジュースといえば、傷がついて、そのままでは出荷できないりんごを使うのが常識でしたが、私たちは完熟りんご100%のジュースを作りたくて。何度も試作・試飲を繰り返して、ようやく、満足のいくジュースを完成させました」",
          speaker: "板柳町長・りんごワーク研究所理事長 舘岡一郎さん",
          sourceLabel: "出典：SHUN GATE「小さな町にあふれる大きな“りんご愛”」",
          sourceHref: SHUN_GATE_URL,
        },
        {
          kind: "prose",
          paragraphs: [
            "使うのは、木の上で熟した板柳町のりんごだけ。とくに完熟したものを選び、甘さ、香り、酸味の優れたものを数種類合わせます。そして、皮も種もまるごと搾ります。",
          ],
        },
      ],
    },
    {
      tone: "paper",
      labelledBy: "ringo-work-chapter-3",
      blocks: [
        {
          kind: "chapterHead",
          id: "ringo-work-chapter-3",
          number: "03",
          title: "葉を残して、りんごを育てる農家",
        },
        {
          kind: "figure",
          image: RINGO_WORK_PHOTOS.dobuchiCanal,
          layout: "wide",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: [
            "板柳のりんごのおいしさは、風土だけでなく、作り手の技術にも支えられています。",
            "板柳町の農家で、板柳有機農法研究会の代表をつとめる佐藤勉さんは、「葉とらず」という育て方を続けています。りんごは日に当たると赤く色づくため、ふつうは収穫前に、日をさえぎる葉を摘み取ります。佐藤さんは葉を摘まずに残し、りんごにかぶさった葉だけを束ねて、輪ゴムで留めます。",
          ],
        },
        {
          kind: "quote",
          quote: "「こうしてりんごに被っている葉っぱを束ねて輪ゴムで止める。そうするとりんごに日が当たるでしょう。1日にできるのは木10本くらいかなあ」",
          speaker: "板柳有機農法研究会 代表 佐藤勉さん",
          sourceLabel: "出典：SHUN GATE「小さな町にあふれる大きな“りんご愛”」",
          sourceHref: SHUN_GATE_URL,
        },
        {
          kind: "prose",
          paragraphs: [
            "葉を残すと光合成が進み、りんごに養分が行き届いて、味が濃くなるといいます。一つ一つのりんごに手をかける、気の遠くなるような作業です。",
            "佐藤さんは、訪れた取材者にりんごを手で割って渡し、こう話しました。",
          ],
        },
        {
          kind: "quote",
          quote: "「美味しいりんごは、ナイフを当てるだけでも果汁が出てくるよ」",
          speaker: "板柳有機農法研究会 代表 佐藤勉さん",
          sourceLabel: "出典：SHUN GATE「小さな町にあふれる大きな“りんご愛”」",
          sourceHref: SHUN_GATE_URL,
        },
        {
          kind: "seasons",
          heading: "りんごの1年",
          items: [
            { period: "1〜3月", title: "剪定", description: "枝の形を整え、春を待つ" },
            { period: "5月中旬", title: "花の季節", description: "岩木山に残雪があるころ、りんご園が花と甘い香りに包まれる" },
            {
              period: "夏",
              title: "りんご灯まつり",
              description: "実りを表した「りんご山笠」の提灯が、太鼓と掛け声とともに町を練り歩く",
            },
            {
              period: "秋",
              title: "収穫",
              description: "りんごが真っ赤に色づき、収穫を迎える",
              highlight: true,
            },
            { period: "冬", title: "雪の平野", description: "一面が銀世界になる" },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "ringo-work-chapter-4",
      blocks: [
        {
          kind: "chapterHead",
          id: "ringo-work-chapter-4",
          number: "04",
          title: "まるかじりできるりんごを、町ぐるみで",
        },
        {
          kind: "figure",
          image: RINGO_WORK_PHOTOS.appleBlossoms,
          layout: "wide",
          aspectRatio: "3 / 2",
        },
        {
          kind: "spread",
          paragraphs: [
            "板柳町は、平成14年に日本で唯一の「りんごまるかじり条例」を定めました。まるかじりできるくらいおいしく、安全なりんごを育てようと、育て方の決まりや生産者の情報を公開することを約束した条例です。若い生産者向けの講習会も開かれ、板柳町ではりんご農家の息子が後を継ぐ割合が高い、と舘岡町長は話しています。",
            "りんごは、食べるだけではありません。りんごで染める草木染めや、りんごの樹皮で編む民芸品など、木までまるごと使われています。舘岡町長は「板柳町のりんごは働き者」と、ブランド名の「Ringo Work」に掛けて語りました。",
            "完熟アップルジュースには、紅玉を中心にしたオリジナルテイスト、ジョナゴールドのリフレッシュテイスト、スターキングのスウィートテイストなどがあります。オリジナルテイストは、りんごワーク研究所ができた当初からつくられてきた、代表の一本です。",
          ],
          image: RINGO_WORK_PHOTOS.earlySpring,
          aspectRatio: "3 / 2",
        },
      ],
    },
  ],
  drinksChapter: {
    number: "05",
    title: "りんごワーク研究所のドリンク",
    lead: "木の上で熟した板柳町のりんごを、皮から種まで丸ごと搾ったジュースです。贈り物や、家でゆっくり過ごす日に、りんごをまるかじりしたような味わいをどうぞ。",
    showcaseLabel: "りんごワーク研究所のドリンク",
    columns: 4,
  },
  sources: [
    { label: "SHUN GATE「小さな町にあふれる大きな“りんご愛” 青森県北津軽郡板柳町」", href: SHUN_GATE_URL },
    {
      label: "ニッポン旅マガジン（2023年5月5日）「完熟アップルジュース 『オリジナルテイスト』【青森県板柳町】」",
      href: "https://tabi-mag.jp/itayanagi-applejuice/",
    },
    { label: "板柳町「町の紹介」", href: "https://www.town.itayanagi.aomori.jp/about/about/" },
    { label: "板柳町「板柳町はこんなところ」", href: "https://www.town.itayanagi.aomori.jp/work/farming/itayanagi.html" },
    {
      label: "りんごワーク研究所 オンラインショップ「オリジナルテイスト 720ml」（アーカイブ 2026年4月23日）",
      href: "http://web.archive.org/web/20260423033855/https://www.ringo-work.com/products/detail.php?product_id=432",
    },
    { label: "青森りんご公式サイト「りんごが収穫できるまで」", href: "https://www.aomori-ringo.or.jp/method/" },
  ],
  photoCredits: [
    { subject: "ヒーロー（岩木山のふもとのりんご園・秋）", ...RINGO_WORK_PHOTOS.orchardIwaki.credit },
    { subject: "第1章（弘前市と板柳町の境、岩木川にかかる津軽りんご大橋）", ...RINGO_WORK_PHOTOS.ohashiBridge.credit },
    { subject: "第2章（弘前市岩木の赤いふじ）", ...RINGO_WORK_PHOTOS.fujiRed.credit },
    { subject: "第3章（りんご畑のわきを流れる土淵堰と岩木山）", ...RINGO_WORK_PHOTOS.dobuchiCanal.credit },
    { subject: "第4章（弘前市のりんごの花と岩木山）", ...RINGO_WORK_PHOTOS.appleBlossoms.credit },
    { subject: "第4章の補助（初春の岩木山とりんご畑）", ...RINGO_WORK_PHOTOS.earlySpring.credit },
  ],
  derivativeNotice:
    "※CC BY-SA ライセンスの写真（岩木山のふもとのりんご園・秋／弘前市岩木の赤いふじ／初春の岩木山とりんご畑）はリサイズおよび WebP 変換を行って掲載しており、加工画像にもそれぞれ同一のライセンス（CC BY-SA 3.0 / CC BY-SA 4.0）が適用されます。津軽りんご大橋以外の5枚は、同じ津軽りんご地帯の隣市・弘前市周辺で撮影された写真です。",
};
