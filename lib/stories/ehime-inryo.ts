import type { StoryImageSpec } from "@/design-system";
import type { MakerStoryData } from "./types";

const WIDTHS = [640, 960, 1280, 1600] as const;
const HERO_WIDTHS = [320, 480, 640, 960, 1280, 1600] as const;

const EHIME_KIOKU_URL = "https://www.i-manabi.jp/system/regionals/regionals/ecode:1/7/view/1276";
const SANKEI_2024_URL = "https://www.sankei.com/article/20240607-WO5U5H2DQ5LOFKIRECCXYCEV4Q/";

export const EHIME_INRYO_PHOTOS = {
  karihamaSea: {
    basePath: "/images/ehime-inryo/01-karihama-terraces-sea",
    widths: HERO_WIDTHS,
    width: 1600,
    height: 1200,
    alt: "宇和海を見下ろす斜面に広がる、愛媛県西予市・狩浜の石垣の段畑とみかんの木々",
    caption: "宇和海を見下ろす、西予市・狩浜の段畑。",
    position: "50% 38%",
    credit: {
      creditText: "Photo: Indiana jo (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Karihama_Terrace_Field_03.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  karihamaStone: {
    basePath: "/images/ehime-inryo/02-karihama-stone-terraces",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "山の斜面に石を積み上げてつくられた愛媛県西予市・狩浜の段畑",
    caption: "石を積んでつくられた、狩浜の段畑。",
    position: "50% 44%",
    credit: {
      creditText: "Photo: Indiana jo (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Karihama_Terrace_Field_01.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  matsuyamaOrchard: {
    basePath: "/images/ehime-inryo/03-matsuyama-tanimachi-mikan-orchard",
    widths: WIDTHS,
    width: 1600,
    height: 1068,
    alt: "秋空の下、実りの季節を迎えた愛媛県松山市谷町のみかん畑",
    caption: "松山市谷町のみかん畑。",
    position: "50% 48%",
    credit: {
      creditText: "Photo: CT-May (CC0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Tanimachi,_Matsuyama_-_panoramio_20251028_(1).jpg",
      licenseName: "CC0",
      licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    },
  },
  maajiVillage: {
    basePath: "/images/ehime-inryo/04-yawatahama-maaji-village",
    widths: WIDTHS,
    width: 1600,
    height: 1070,
    alt: "山の斜面のみかん畑と瓦屋根の集落が寄り添う、愛媛県八幡浜市真網代の風景",
    caption: "みかんの町、八幡浜市真網代の集落。",
    position: "50% 46%",
    credit: {
      creditText: "Photo: Misei sen (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:%E7%9C%9F%E7%B6%B2%E4%BB%A3%E9%9B%86%E8%90%BD_2017.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  monorail: {
    basePath: "/images/ehime-inryo/05-sadamisaki-mikan-monorail",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "愛媛県佐田岬の急斜面のみかん畑に敷かれた、みかん運搬用の小型モノレール",
    caption: "佐田岬の畑で、みかんを運ぶモノレール。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: VKaeru (CC BY-SA 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Mikan_train.jpg",
      licenseName: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
  },
  uwaSea: {
    basePath: "/images/ehime-inryo/06-uwa-sea-yawatahama",
    widths: WIDTHS,
    width: 1600,
    height: 902,
    alt: "愛媛県八幡浜から望む穏やかな宇和海の海面と岬の連なり",
    caption: "八幡浜から見た宇和海。",
    position: "50% 52%",
    credit: {
      creditText: "Photo: Yobito KAYANUMA (CC BY-SA 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:%E5%AE%87%E5%92%8C%E6%B5%B7_-_panoramio.jpg",
      licenseName: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
  },
} satisfies Record<string, StoryImageSpec>;

export const EHIME_INRYO_STORY_DATA: MakerStoryData = {
  place: "ehime-inryo",
  shortPlace: "愛媛",
  heroImage: EHIME_INRYO_PHOTOS.karihamaSea,
  ogImage: {
    url: "/images/ehime-inryo/01-karihama-terraces-sea.jpg",
    width: 2400,
    height: 1800,
    alt: EHIME_INRYO_PHOTOS.karihamaSea.alt,
  },
  hero: {
    eyebrow: "愛媛県・産地とつくり手",
    title: "空と海と石垣、3つの光がみかんを育てる。",
    titlePhrases: ["空と海と石垣、", "3つの光が", "みかんを育てる。"],
    subtitle: "愛媛県／えひめ飲料",
    lead: "宇和海を見下ろす急な斜面に、石垣の段々畑が続いています。愛媛のみかんは、空と海と石垣、3つの方向から光を受けて育ちます。そのみかんをジュースにして届けようと、昭和27年に生まれたのがポンジュースです。",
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
            "愛媛の南、宇和海に面した山の斜面には、石垣を積んだ段々畑が、斜面の上へ続いています。見上げると「耕して天に至る」と形容されるほどの景色です。",
            "この段々畑は、山を少しずつ耕し、出てきた石を積み上げてつくられました。段差があるおかげで、みかんの木はたがいに重ならず日を受けられます。風通しがよく、水はけもよい斜面です。",
            "光は空からだけではありません。海面が照り返す光、日中に温まった石垣が返す光。南予ではこの3つを「3つの太陽」と呼びます。みかんは、いくつもの方向から光を浴びて育ちます。",
          ],
        },
      ],
    },
    {
      tone: "deep",
      labelledBy: "ehime-inryo-chapter-1",
      flushTop: true,
      blocks: [
        {
          kind: "figure",
          image: EHIME_INRYO_PHOTOS.karihamaStone,
          layout: "full",
          blendBottom: true,
        },
        {
          kind: "chapterHead",
          id: "ehime-inryo-chapter-1",
          number: "01",
          title: "アメリカの工場で見つけた、みかんの新しい道",
        },
        {
          kind: "prose",
          paragraphs: [
            "ポンジュースの物語は、昭和26年（1951年）のアメリカから始まります。前身の愛媛県青果販売農業協同組合連合会、通称・青果連の会長だった桐野忠兵衛が、「愛媛県のみかん産業をどのように発展させるか」を考えて海を渡りました。",
            "見学したジュース工場では、オレンジやグレープフルーツが次々と運び込まれ、缶詰や飲み物になっていきました。桐野会長は、みかんをはじめとする柑橘が、飲み物として売るのに向いていると気づきます。帰国するとすぐに役員会を開き、工場づくりに取りかかりました。",
            "昭和27年（1952年）12月、松山の三津に工場ができ、ポンジュースが生まれます。渡米から1年あまりのことでした。",
          ],
        },
        {
          kind: "facts",
          items: [
            { number: "1952", suffix: "年", description: "三津工場が完成し、ポンジュースが生まれた年" },
            { number: "3", suffix: "つ", description: "空、海面、石垣。南予で「3つの太陽」と呼ばれる光" },
            { number: "7", suffix: "割", description: "柑橘の収穫量日本一の愛媛で、南予地域が占める割合" },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "ehime-inryo-chapter-2",
      blocks: [
        {
          kind: "chapterHead",
          id: "ehime-inryo-chapter-2",
          number: "02",
          title: "会長みずから、1軒ずつ売り歩いた",
        },
        {
          kind: "prose",
          paragraphs: [
            "当時の日本で売られていたジュースには、果汁を使わず、色や甘みをつけたものが多くありました。ポンジュース第1号は果汁20％ほどでしたが、それでも珍しい飲み物でした。",
            "知られていないジュースを売るのは、たいへんな仕事でした。桐野会長はみずから、松山や東京の旅館や料理屋を1軒ずつ訪ねて歩いたといいます。昼ごはんを食べた店でも、ポンジュースを注文したそうです。ところが旅館や料理屋は、飲み物を酒屋から仕入れていました。そこで今度は、酒屋を一軒ずつ回ります。大阪では、古い自動車にポンジュースの看板を掲げ、にぎやかな街を走らせました。",
            "名前をつけたのは、当時の愛媛県知事・久松定武氏です。発売当時のポスターには「日本で生まれて世界に輝くポンジュース」とあり、「日本一」のポンから取ったと伝えられています。",
            "工場の入り口には、いまもこんな言葉が掲げられています。",
          ],
        },
        {
          kind: "quote",
          quote: "「農協人の精神、青果連の役割は農家、農民のためにある。」",
          speaker: "工場の入り口の掲示",
          sourceLabel: "出典：データベース『えひめの記憶』「愛媛の技と匠」",
          sourceHref: EHIME_KIOKU_URL,
        },
        {
          kind: "prose",
          paragraphs: [
            "ポンジュースは、発売のころから、傷があったり小さすぎたりして、そのままでは売りにくいみかんを搾ってつくられてきました。生果では売りにくいみかんが、ジュースになって農家の支えになったのです。",
          ],
        },
      ],
    },
    {
      tone: "paper",
      labelledBy: "ehime-inryo-chapter-3",
      blocks: [
        {
          kind: "chapterHead",
          id: "ehime-inryo-chapter-3",
          number: "03",
          title: "昭和44年、果汁100％のポンジュースへ",
        },
        {
          kind: "figure",
          image: EHIME_INRYO_PHOTOS.matsuyamaOrchard,
          layout: "wide",
          aspectRatio: "3 / 2",
        },
        {
          kind: "prose",
          paragraphs: [
            "昭和44年（1969年）、ポンジュースは大きな節目を迎えます。全国に先駆けて、果汁100％のポンジュースが発売されました。容器は、口が細く、胴が水滴のようにふくらんだ1Lの瓶です。",
            "当時の缶詰のポスターには、こんな文句がありました。",
          ],
        },
        {
          kind: "quote",
          quote: "「200ｇのカンのために、私たちは、500ｇのミカンをしぼります。」",
          speaker: "昭和44年ごろの宣伝ポスター",
          sourceLabel: "出典：データベース『えひめの記憶』「愛媛の技と匠」",
          sourceHref: EHIME_KIOKU_URL,
        },
        {
          kind: "prose",
          paragraphs: [
            "その後も、昭和47年には日本初のチルド（冷蔵）オレンジジュース、昭和57年には酸味を抑えた「ソフトタイプ」を日本で初めて出すなど、飲みやすさを工夫してきました。平成6年（1994年）には、先人たちの苦労を後世に残そうと、旧三津工場の跡地に「ポンジュース発祥の地」の石碑が建てられました。",
            "平成19年（2007年）には、「愛媛県では蛇口からポンジュースが出る」という都市伝説を再現するため、ポンジュースの出る蛇口までつくっています。いまでは愛媛観光の名物のひとつです。",
          ],
        },
        {
          kind: "seasons",
          heading: "みかんの1年とポンジュースの歩み",
          items: [
            {
              period: "明治28年",
              title: "段々畑の始まり",
              description: "西宇和で温州みかんの栽培が始まり、山を耕して出た石で段々畑がつくられる",
            },
            {
              period: "昭和27年",
              title: "ポンジュース誕生",
              description: "三津工場が完成し、ポンジュースが発売される",
            },
            {
              period: "10〜12月",
              title: "収穫の季節",
              description: "露地のみかんがいちばん多く出回るころ。畑ではモノレールがみかんを運ぶ",
              highlight: true,
            },
            {
              period: "冬から3月",
              title: "旬の終わりまで",
              description: "露地のみかんの旬は3月ごろまで続く",
            },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "ehime-inryo-chapter-4",
      blocks: [
        {
          kind: "chapterHead",
          id: "ehime-inryo-chapter-4",
          number: "04",
          title: "「ポンジュースをやめるわけにはいかない」",
        },
        {
          kind: "figure",
          image: EHIME_INRYO_PHOTOS.monorail,
          layout: "wide",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: [
            "みかんは、松山工場へトラックで運ばれます。大きさごとに分けられ、人の目で傷んだ実が取り除かれ、何度も洗われます。そして特殊な形の搾汁機で、皮をむきながら一つ一つ搾られます。",
            "2024年、輸入するオレンジ果汁の値段が大きく上がりました。オレンジジュースの販売を休む会社もあるなかで、えひめ飲料はポンジュースに使うみかん果汁の割合を増やしました。",
          ],
        },
        {
          kind: "quote",
          quote: "「オレンジ果汁が高騰したからといって、当社はポンジュースの生産をやめるわけにはいかない」",
          speaker: "えひめ飲料 総合戦略部 越智俊介部長",
          sourceLabel: "出典：産経ニュース 2024年6月7日",
          sourceHref: SANKEI_2024_URL,
        },
        {
          kind: "prose",
          paragraphs: ["その理由は、会社の始まりにあります。えひめ飲料の総合戦略部の越智部長は、こう話しています。"],
        },
        {
          kind: "quote",
          quote:
            "「よりみかんのおいしさが伝わる商品になったポンジュースを通し、愛媛のみかんのおいしさを再確認してもらいたい。それが農家の収入や担い手確保の一助となり、ひいてはみかん産地を守ることにつながっていけば」",
          speaker: "えひめ飲料 総合戦略部 越智俊介部長",
          sourceLabel: "出典：産経ニュース 2024年6月7日",
          sourceHref: SANKEI_2024_URL,
        },
        {
          kind: "spread",
          paragraphs: [
            "70年以上前、桐野会長が考えた「愛媛のみかん産業をどう発展させるか」という問いは、いまも受けつがれています。",
          ],
          image: EHIME_INRYO_PHOTOS.maajiVillage,
          aspectRatio: "3 / 2",
        },
      ],
    },
  ],
  drinksChapter: {
    number: "05",
    title: "えひめ飲料のドリンク",
    lead: "愛媛のみかんから生まれたポンジュースをはじめ、えひめ飲料のドリンクを並べました。集まりのテーブルに、段々畑の光を受けたみかんの味をどうぞ。",
    showcaseLabel: "えひめ飲料のドリンク",
    columns: 4,
    bannerImage: {
      image: EHIME_INRYO_PHOTOS.uwaSea,
      layout: "wide",
      aspectRatio: "16 / 9",
    },
  },
  sources: [
    { label: "えひめ飲料「ポンジュースの歴史」", href: "https://www.ehime-inryo.co.jp/pomstory/index.html" },
    { label: "えひめ飲料「名前の由来」", href: "https://www.ehime-inryo.co.jp/pomstory/namae.html" },
    { label: "えひめ飲料「パッケージヒストリー」", href: "https://www.ehime-inryo.co.jp/pomstory/oisisa.html" },
    { label: "えひめ飲料「ポンジュースができるまで」", href: "https://www.ehime-inryo.co.jp/pomstory/process.html" },
    { label: "えひめ飲料「沿革」", href: "https://www.ehime-inryo.co.jp/company/history.html" },
    { label: "えひめ飲料「会社理念」", href: "https://www.ehime-inryo.co.jp/company/philosophy.html" },
    {
      label: "愛媛県生涯学習情報提供システム データベース『えひめの記憶』「愛媛の技と匠（平成9年度） 第1章 自然を生かす技」",
      href: EHIME_KIOKU_URL,
    },
    {
      label: "産経ニュース（2024年6月7日）「誕生70年超の『ポンジュース』が魅惑の大変身 輸入オレンジ果汁高騰でミカン増し増し」",
      href: SANKEI_2024_URL,
    },
    {
      label: "農林水産省広報誌 aff（2024年2月号）「連載 旅する農業遺産『愛媛県 日本農業遺産 愛媛・南予の柑橘農業システム』」",
      href: "https://www.maff.go.jp/j/pr/aff/2402/heritage05.html",
    },
    { label: "西宇和みかん「自然を生かした段々畑」（2019年1月）", href: "https://nishiuwamikan.com/news/2019/01/no040/" },
    { label: "JAえひめ南公式通販ブログ「愛媛みかんの旬の時期は？」", href: "https://e-minami.sanchoku-prime.com/blog/mikan-season" },
  ],
  photoCredits: [
    { subject: "ヒーロー（西予市・狩浜の段畑と宇和海）", ...EHIME_INRYO_PHOTOS.karihamaSea.credit },
    { subject: "第1章（狩浜の石垣の段畑）", ...EHIME_INRYO_PHOTOS.karihamaStone.credit },
    { subject: "第3章（松山市谷町のみかん畑）", ...EHIME_INRYO_PHOTOS.matsuyamaOrchard.credit },
    { subject: "第4章（佐田岬のみかん運搬用モノレール）", ...EHIME_INRYO_PHOTOS.monorail.credit },
    { subject: "第4章の補助（八幡浜市真網代の集落と瓦屋根）", ...EHIME_INRYO_PHOTOS.maajiVillage.credit },
    { subject: "第5章・結び（八幡浜から見た宇和海）", ...EHIME_INRYO_PHOTOS.uwaSea.credit },
  ],
  derivativeNotice:
    "※CC BY-SA ライセンスの写真（西予市・狩浜の段畑と宇和海／狩浜の石垣の段畑／八幡浜市真網代の集落と瓦屋根／佐田岬のみかん運搬用モノレール／八幡浜から見た宇和海）はリサイズおよび WebP 変換を行って掲載しており、加工画像にもそれぞれ同一のライセンス（CC BY-SA 3.0 / CC BY-SA 4.0）が適用されます。",
};
