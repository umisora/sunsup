import type { StoryImageSpec } from "@/design-system";
import type { MakerStoryData } from "./types";

const WIDTHS = [640, 960, 1280, 1600] as const;

const DRINK_PLANET_URL = "https://www.drinkplanet.jp/bartenders/view/144";

export const KIMINO_PHOTOS = {
  aridaMikan: {
    basePath: "/images/kimino/01-arida-mikan-mountain-sea",
    widths: WIDTHS,
    width: 1600,
    height: 1070,
    alt: "みかんの実る斜面と川、遠くに海を望む和歌山県有田市の「有田みかんの山」",
    caption: "みかんが実る、和歌山県有田市の「有田みかんの山」。",
    position: "68% 48%",
    thumbSrc: "/images/kimino/01-arida-mikan-mountain-sea-160.webp",
    credit: {
      creditText: "Photo: 有田市 (CC BY 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Wakayama-Mount_Arida_mandarin_orange-xl.jpg",
      licenseName: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
  },
  hirogawaStone: {
    basePath: "/images/kimino/02-hirogawa-stone-terrace-mikan",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "石垣が積まれた段の上でオレンジ色に実る、和歌山県広川町のみかん園",
    caption: "石垣の上に実る、和歌山県広川町のみかん。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Indiana jo (CC0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Stone_terrace_orange_orchard_in_Hirogawa.jpeg",
      licenseName: "CC0",
      licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    },
  },
  aomoriApple: {
    basePath: "/images/kimino/03-aomori-apple-branch-iwaki",
    widths: WIDTHS,
    width: 1600,
    height: 1072,
    alt: "残雪の岩木山を背に白い花を咲かせる、青森県弘前市のりんごの枝",
    caption: "青森県弘前市、りんごの花と岩木山。",
    position: "50% 45%",
    credit: {
      creditText: "Photo: 岩浪陸 (CC BY 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:An_apple_branch_with_Mount_Iwaki_in_the_background.jpg",
      licenseName: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
  },
  yamanashiPeach: {
    basePath: "/images/kimino/04-yamanashi-peach-blossoms",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "春の光のもと、一面がピンク色の花に染まる山梨県の桃畑",
    caption: "春、ピンク色に染まる山梨県の桃畑。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Yobito KAYANUMA (CC BY-SA 3.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:%E6%A1%83%E7%95%91_-_panoramio_(1).jpg",
      licenseName: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
  },
  kakegawaTea: {
    basePath: "/images/kimino/05-kakegawa-tea-fields-awagatake",
    widths: WIDTHS,
    width: 1600,
    height: 1066,
    alt: "新緑の畝が連なる静岡県掛川の茶園と背後にそびえる粟ヶ岳",
    caption: "静岡県掛川の茶園と粟ヶ岳。",
    position: "50% 48%",
    credit: {
      creditText: "Photo: 掛川市 観光・CP課 (CC BY 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Awaga_take_to_Chaen_201805mid_1.jpg",
      licenseName: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
  },
  yuzuRaindrops: {
    basePath: "/images/kimino/06-yuzu-fruit-raindrops",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "雨露をまとった完熟ゆずの実と緑の葉",
    caption: "雨露をまとったゆずの実。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: Asiainfocenter (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Zrele_Yuzu.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      note: "※撮影地の記載がない一般的なゆず果実の写真（特定の産地やKIMINOの契約農園で撮影されたものではありません）",
    },
  },
} satisfies Record<string, StoryImageSpec>;

export const KIMINO_STORY_DATA: MakerStoryData = {
  place: "kimino",
  shortPlace: "日本の果樹園",
  heroImage: KIMINO_PHOTOS.aridaMikan,
  ogImage: {
    url: "/images/kimino/01-arida-mikan-mountain-sea.jpg",
    width: 2400,
    height: 1605,
    alt: KIMINO_PHOTOS.aridaMikan.alt,
  },
  hero: {
    eyebrow: "日本の果樹園・産地とつくり手",
    title: "ゆずの香りに驚いた、ひとりのお客から。",
    subtitle: "日本の果樹園／KIMINO",
    lead: "KIMINOの名は「君の」から。東京・中目黒のバーで出していたゆずのカクテルに、海外からのお客が感動したことが始まりでした。自信を持ってすすめられるジュースが見つからず、つくり手たちは自分たちでつくる道を選び、日本各地の果樹園と手を組んでいきました。",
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
            "KIMINOの公式サイトには、名前の由来がこう書かれています。「君の - きみの - yours」。",
            "同じページで、KIMINOは自分たちのことを「日本の農家であり、つくり手」と紹介しています。大事にしているのは「簡素」、つまり本当に必要なものだけを使うという考えです。果実がいちばん実るときを見極めて収穫し、原料は自社の畑と、志を同じくする小さな家族農家から届くといいます。",
            "その始まりは、果樹園ではなく、東京のバーでした。",
          ],
        },
      ],
    },
    {
      tone: "deep",
      labelledBy: "kimino-chapter-1",
      blocks: [
        {
          kind: "chapterHead",
          id: "kimino-chapter-1",
          number: "01",
          title: "中目黒のバーで、ゆずのカクテルが生まれた",
        },
        {
          kind: "prose",
          paragraphs: [
            "KIMINOを手がけるのは、中目黒でバー「berry」を営んでいたクリエイターのチームです。店では、フレッシュなゆずを使ったカクテルを出していました。",
            "その香りに感激した海外からのお客が、このゆずのジュースを自分の国へ持って帰りたいと頼みました。ところが、チームが自信を持ってすすめられるジュースは、どこを探しても見つからなかったといいます。",
            "チームは、当時をこう振り返っています。",
          ],
        },
        {
          kind: "quote",
          quote:
            "「僕たちのカクテルはフレッシュな果汁をそのまま使っているから、インパクトのあるユズのフレーバーをそのまま楽しんでもらえるけれど、市販のドリンクはどれも保存料や酸味料、甘味料、香料などが添加されていて風味も香りも別物。ならば、高品質で添加物を加えていないユズのジュースを自分たちで作ればいいのでは、そう思ったんです」",
          speaker: "KIMINOのチーム",
          sourceLabel: "出典：DRINK PLANET「【KIMINO DRINKS】」",
          sourceHref: DRINK_PLANET_URL,
        },
        {
          kind: "prose",
          paragraphs: ["こうして、自分たちでジュースをつくる挑戦が始まりました。"],
        },
        {
          kind: "facts",
          items: [
            { number: "2017", suffix: "年", description: "キミノ・ドリンクスが起業した年（まぐまぐニュース！ 2020年3月24日）" },
            { number: "5", suffix: "つ", description: "果実の産地として公式FAQが挙げる、四国、九州、和歌山、青森、山梨" },
            { number: "2016", suffix: "年冬", description: "前身のチームが、中目黒のバーでゆずのカクテルを出していたころ" },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "kimino-chapter-2",
      blocks: [
        {
          kind: "chapterHead",
          id: "kimino-chapter-2",
          number: "02",
          title: "一緒につくりたい農家を、時間をかけて探した",
        },
        {
          kind: "figure",
          image: KIMINO_PHOTOS.hirogawaStone,
          layout: "wide",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: [
            "ジュースをつくるには、原料を届けてくれる農家と、瓶に詰める工場が必要です。チームはパートナーを探し、少人数で日本とアメリカ向けの製造を始めました。",
            "農家を見つけるまでには、長い時間がかかったそうです。どんな農法で育てているか。農薬や化学肥料を使っているか。新しいものづくりに興味があるか。そうした点を、話し合いを重ねて確かめていきました。",
            "どの果実を使うかを決めるときも、果実の風味だけでなく、パートナーになる農家が決め手になったといいます。いくら風味がよくても、一緒にものづくりをしたいと思える農家が見つからなければ、ドリンクは生まれません。",
            "やがて、使う果実は日本各地に広がりました。公式FAQによると、産地は四国、九州、和歌山、青森、山梨など。ゆずは四国、みかんは和歌山、りんごは青森、ももは山梨。水は兵庫県の水が使われています。",
          ],
        },
      ],
    },
    {
      tone: "paper",
      labelledBy: "kimino-chapter-3",
      blocks: [
        {
          kind: "chapterHead",
          id: "kimino-chapter-3",
          number: "03",
          title: "果実の香りを、できるだけそのまま",
        },
        {
          kind: "figure",
          image: KIMINO_PHOTOS.aomoriApple,
          layout: "wide",
          aspectRatio: "3 / 2",
        },
        {
          kind: "prose",
          paragraphs: [
            "KIMINOの商品ページには、ゆずのスパークリングジュースについて「手で摘み取ったゆず、兵庫県の水、そして有機さとうきびだけでつくりました」とあります。",
            "チームは、ものづくりで大切にしていることをこう話しています。",
          ],
        },
        {
          kind: "quote",
          quote:
            "「果実を使ったドリンクは香料の使いすぎでオーバーフレーバーになっているものがほとんどだけれど、果たしてこうした添加物は必要でしょうか。フルーツ本来の香りやフレーバーで十分なのでは？ KIMINOはものづくりを行うメーカーとして製造における透明性をできるだけ保ちたいと考えています。それが消費者への責任だと思うから」",
          speaker: "KIMINOのチーム",
          sourceLabel: "出典：DRINK PLANET「【KIMINO DRINKS】」",
          sourceHref: DRINK_PLANET_URL,
        },
        {
          kind: "figure",
          image: KIMINO_PHOTOS.yuzuRaindrops,
          layout: "inset",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: ["果汁と水だけでつくった、砂糖を入れないスパークリングウォーターもあります。"],
        },
        {
          kind: "seasons",
          heading: "果樹園と季節",
          items: [
            { period: "春", title: "ももの花", description: "山梨の桃畑がピンク色に染まるころ" },
            { period: "春", title: "りんごの花", description: "青森では、岩木山のふもとのりんごに白い花が咲く" },
            {
              period: "実りの季節",
              title: "手摘み",
              description: "果実がいちばん実るときを見極めて、手で摘み取る",
              highlight: true,
            },
            { period: "一年を通して", title: "瓶へ", description: "各地の果樹園から届いた果実が、ドリンクになる" },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "kimino-chapter-4",
      blocks: [
        {
          kind: "chapterHead",
          id: "kimino-chapter-4",
          number: "04",
          title: "バーのゆずから、産地と都市をつなぐほうへ",
        },
        {
          kind: "figure",
          image: KIMINO_PHOTOS.yamanashiPeach,
          layout: "wide",
          aspectRatio: "4 / 3",
        },
        {
          kind: "prose",
          paragraphs: ["農家と関わるうちに、チームは農業そのものに関心を持つようになったといいます。"],
        },
        {
          kind: "quote",
          quote:
            "「日本の地方は高齢化、過疎化が進み、農業を担う人口が年々少なくなっている。一方で東京はますます大きくなって産地との距離が大きくなっていますよね。『KIMINO』をきっかけに現代の農家が直面する問題に気づき、あらためて農業、つまりものづくりの根幹の部分に目を向けることができたんです」",
          speaker: "KIMINOのチーム",
          sourceLabel: "出典：DRINK PLANET「【KIMINO DRINKS】」",
          sourceHref: DRINK_PLANET_URL,
        },
        {
          kind: "prose",
          paragraphs: ["取材を受けたころ、チームは静岡に農地を用意し、原料になる果実や野菜を育てていこうと考えていました。"],
        },
        {
          kind: "quote",
          quote:
            "「僕たちが目指すのは、クリエイティブでサステイナブルな、農業からものづくりを行うメーカー。都市と産地を結んで農業を活性化させ、自分たちが口にする食糧の生産にも携わる、そんな方法を模索していきたいと思っています」",
          speaker: "KIMINOのチーム",
          sourceLabel: "出典：DRINK PLANET「【KIMINO DRINKS】」",
          sourceHref: DRINK_PLANET_URL,
        },
        {
          kind: "spread",
          paragraphs: [
            "バーのゆずのカクテルから始まった物語は、果実を育てる農家と、それを受け取る人をつなぐほうへ広がっています。",
          ],
          image: KIMINO_PHOTOS.kakegawaTea,
          aspectRatio: "3 / 2",
        },
      ],
    },
  ],
  drinksChapter: {
    number: "05",
    title: "KIMINOのドリンク",
    lead: "四国のゆず、和歌山のみかん、青森のりんご、山梨のもも。手で摘み取った果実を使ったKIMINOのドリンクを並べました。持ち寄りの会や手土産に、果実の香りを楽しめる一本をどうぞ。",
    showcaseLabel: "KIMINOのドリンク",
    columns: 4,
  },
  sources: [
    { label: "KIMINO「私たちについて」", href: "https://jp.kimino.com/pages/about" },
    { label: "KIMINO「よくあるご質問」", href: "https://jp.kimino.com/pages/faq" },
    { label: "KIMINO「YUZUスパークリングジュース」", href: "https://jp.kimino.com/products/yuzu-drink-product-title", shop: true },
    { label: "KIMINO「RINGOスパークリングジュース」", href: "https://jp.kimino.com/products/ringo-sparkling-juice" },
    { label: "KIMINO「MIKANスパークリングジュース」", href: "https://jp.kimino.com/products/mikan-sparking-juice", shop: true },
    { label: "DRINK PLANET「【KIMINO DRINKS】」（文：Ryoko Kuraishi）", href: DRINK_PLANET_URL },
    {
      label: "クウネルWeb「昔ながらの日本の味を世界へ発信。手づみされた果物と天然水から作られたクラフトドリンク『KIMINO』」",
      href: "https://kunel-salon.com/food/19319/",
    },
    {
      label: "まぐまぐニュース！（2020年3月24日）「柚子を愛した米国人が起業『キミノ・ドリンクス』に学ぶべきこと」",
      href: "https://www.mag2.com/p/news/444797",
    },
    { label: "UMANO「KIMINO DRINKS(キミノドリンクス)」", href: "https://kanazawaumano.jp/kimino.html" },
  ],
  photoCredits: [
    { subject: "ヒーロー（和歌山県有田市「有田みかんの山」と海）", ...KIMINO_PHOTOS.aridaMikan.credit },
    { subject: "第2章（和歌山県広川町の石積みみかん園）", ...KIMINO_PHOTOS.hirogawaStone.credit },
    { subject: "第3章の補助（青森県弘前市のりんごの花と岩木山）", ...KIMINO_PHOTOS.aomoriApple.credit },
    { subject: "第3章（雨露をまとったゆず）", ...KIMINO_PHOTOS.yuzuRaindrops.credit },
    { subject: "第4章（山梨県の桃畑の花）", ...KIMINO_PHOTOS.yamanashiPeach.credit },
    { subject: "第4章の補助（静岡県掛川の茶園と粟ヶ岳）", ...KIMINO_PHOTOS.kakegawaTea.credit },
  ],
  derivativeNotice:
    "※CC BY-SA ライセンスの写真（山梨県の桃畑の花／雨露をまとったゆず）はリサイズおよび WebP 変換を行って掲載しており、加工画像にもそれぞれ同一のライセンス（CC BY-SA 3.0 / CC BY-SA 4.0）が適用されます。各産地の風景写真はそれぞれの土地の風景であり、KIMINOの契約農園を撮影したものではありません。",
};
