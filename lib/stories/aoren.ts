import type { StoryImageSpec } from "@/design-system";
import type { MakerStoryData } from "./types";

const WIDTHS = [640, 960, 1280, 1600] as const;
const HERO_WIDTHS = [320, 480, 640, 960, 1280, 1600] as const;

const FELISSIMO_URL = "https://www.felissimo.co.jp/jisedai/tips/tips-835/";

export const AOREN_PHOTOS = {
  orchardIwaki: {
    basePath: "/images/aoren/01-apple-orchard-mt-iwaki-autumn",
    widths: HERO_WIDTHS,
    width: 1600,
    height: 900,
    alt: "岩木山を背に赤いりんごが実る、青森県弘前市の秋のりんご園",
    caption: "岩木山のふもとに広がる、秋のりんご園。",
    position: "52% 45%",
    credit: {
      creditText: "Photo: 掬茶 (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Apple_orchard_and_Mt._Iwaki,_autumn_2018.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  dobuchiCanal: {
    basePath: "/images/aoren/02-dobuchi-canal-apple-orchards-iwaki",
    widths: WIDTHS,
    width: 1600,
    height: 1200,
    alt: "残雪の岩木山を背景に、弘前市周辺のりんご畑のわきを流れる土淵堰",
    caption: "りんご畑のわきを流れる土淵堰と、残雪の岩木山。",
    position: "50% 44%",
    credit: {
      creditText: "Photo: Indiana jo (CC0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:%E5%9C%9F%E6%B7%B5%E5%A0%B001.jpg",
      licenseName: "CC0",
      licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    },
  },
  fujiRed: {
    basePath: "/images/aoren/03-hirosaki-fuji-apples-red",
    widths: WIDTHS,
    width: 1600,
    height: 922,
    alt: "地面に反射シートが敷かれた畑で真っ赤に実る、青森県弘前市岩木のふじりんご",
    caption: "弘前市岩木の、赤く実ったふじ。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: あおもりくま (CC BY-SA 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Malus_domestica_Fuji_Apple_Hirosaki_Aomori_Japan_20161016c.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  greenApples: {
    basePath: "/images/aoren/04-hirosaki-green-apples-tomomo",
    widths: WIDTHS,
    width: 1600,
    height: 1066,
    alt: "緑の葉の間でみずみずしく育つ、青森県弘前市小友のりんご園の青いりんご",
    caption: "弘前市小友のりんご園で育つ、青いりんご。",
    position: "50% 50%",
    credit: {
      creditText: "Photo: 歯河長瀞夫 (CC BY 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:%E9%9D%92%E3%82%8A%E3%82%93%E3%81%94(%E5%BC%98%E5%89%8D%E5%B8%82%E5%B0%8F%E5%8F%8B).jpg",
      licenseName: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
  },
  earlySpring: {
    basePath: "/images/aoren/05-iwaki-apple-orchards-early-spring",
    widths: WIDTHS,
    width: 1600,
    height: 1048,
    alt: "まだ雪が残る初春の青森県弘前市のりんご畑と、白くそびえる岩木山",
    caption: "雪の残る初春の、弘前のりんご畑と岩木山。",
    position: "50% 45%",
    credit: {
      creditText: "Photo: あおもりくま (CC BY-SA 3.0 / Wikimedia Commons)",
      commonsUrl:
        "https://commons.wikimedia.org/wiki/File:%E5%B2%A9%E6%9C%A8%E5%B1%B1%E3%81%A8%E3%82%8A%E3%82%93%E3%81%94%E7%95%91%EF%BC%88%E5%88%9D%E6%98%A5%EF%BC%89IMG_9116_stitch.jpg",
      licenseName: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
  },
  cherryBlossoms: {
    basePath: "/images/aoren/06-hirosaki-cherry-blossoms-iwaki",
    widths: WIDTHS,
    width: 1600,
    height: 1068,
    alt: "満開の桜並木と残雪の岩木山を望む、春の青森県弘前市の風景",
    caption: "弘前の桜並木と岩木山。",
    position: "50% 45%",
    credit: {
      creditText: "Photo: mko294 (CC BY 4.0 / Wikimedia Commons)",
      commonsUrl: "https://commons.wikimedia.org/wiki/File:Aomori-Hirosaki_Cherry_Blossom_Festival_and_Mt._Iwaki-xl.jpg",
      licenseName: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
  },
} satisfies Record<string, StoryImageSpec>;

export const AOREN_STORY_DATA: MakerStoryData = {
  place: "aoren",
  shortPlace: "青森",
  heroImage: AOREN_PHOTOS.orchardIwaki,
  ogImage: {
    url: "/images/aoren/01-apple-orchard-mt-iwaki-autumn.jpg",
    width: 2400,
    height: 1350,
    alt: AOREN_PHOTOS.orchardIwaki.alt,
  },
  hero: {
    eyebrow: "青森県弘前市・産地とつくり手",
    title: "りんごを、りんごのまま搾りたかった。",
    titlePhrases: ["りんごを、", "りんごのまま", "搾りたかった。"],
    subtitle: "青森県弘前市／JAアオレン",
    lead: "岩木山を見上げる津軽の平野に、りんご園が広がります。安い外国産の果汁が入り始めたころ、青森のつくり手たちは「りんごそのまま」のジュースを目指しました。たどり着いた密閉搾りは、のちに農家の希望を支える一本にもなります。",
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
            "青森県は、りんごの栽培面積も収穫量も全国の半分以上を占める、日本一のりんごの産地です。りんご園は、津軽平野をとりかこむなだらかな斜面と、岩木川の沿岸に集まっています。",
            "秋。りんごの木には、赤く色づいた実がたわわに実ります。遠くに岩木山、畑のわきには用水路。津軽の秋は、そんな景色です。",
            "JAアオレンは、この土地のりんごを一年中ジュースで味わってもらいたいと考えてきました。",
          ],
        },
      ],
    },
    {
      tone: "deep",
      labelledBy: "aoren-chapter-1",
      flushTop: true,
      blocks: [
        {
          kind: "figure",
          image: AOREN_PHOTOS.dobuchiCanal,
          layout: "full",
          blendBottom: true,
        },
        {
          kind: "chapterHead",
          id: "aoren-chapter-1",
          number: "01",
          title: "安い果汁がやってくる、その前に",
        },
        {
          kind: "prose",
          paragraphs: [
            "JAアオレンの正式名称は、青森県農村工業農業協同組合連合会。1972年（昭和47年）10月に工場が動き始めました。",
            "大きな転機は、1990年（平成2年）です。この年の4月、りんご果汁の輸入が自由になりました。海外から安いりんご果汁が入るようになれば、高い国産の果汁は選ばれにくくなる。青森県のりんごに関わるJAグループの人たちは、強い危機感を持ったといいます。",
            "そこで、全国のJAグループから、飲料に携わる技術者が青森に集められました。いまJAアオレンの代表理事会長をつとめる小笠原さんも、当時は一人の技術者としてこの課題に向き合っていました。",
          ],
        },
        {
          kind: "quote",
          quote: "「私は父親もりんご農家で、青森県のりんご産業を絶対に残していきたいという気持ちがありました。」",
          speaker: "JAアオレン 小笠原さん",
          sourceLabel: "出典：フェリシモ「このごろ」2023年11月28日",
          sourceHref: FELISSIMO_URL,
        },
        {
          kind: "facts",
          items: [
            { prefix: "約", number: "60", suffix: "％", description: "全国のりんご生産量に占める青森県の割合" },
            { number: "10", suffix: "年以上", description: "密閉搾りの機械と品質が仕上がるまでにかかった年月" },
            {
              number: "3万6千",
              suffix: "トン",
              segments: [
                { text: "3", kind: "number" },
                { text: "万", kind: "unit" },
                { text: "6", kind: "number" },
                { text: "千トン", kind: "unit" },
              ],
              description: "2008年にJAアオレンが受け入れた加工用りんごの量（過去最高）",
            },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "aoren-chapter-2",
      blocks: [
        {
          kind: "chapterHead",
          id: "aoren-chapter-2",
          number: "02",
          title: "「なぜジュースには入れるの？」という、ひとこと",
        },
        {
          kind: "prose",
          paragraphs: ["開発は行き詰まりました。そのころ、ある消費者からこんな言葉をかけられたといいます。"],
        },
        {
          kind: "quote",
          quote: "「私たちが果物のりんごを食べるときには、ビタミンCを振りかけたりしないのに、なぜジュースには入れるの？」",
          speaker: "ある消費者の言葉",
          sourceLabel: "出典：フェリシモ「このごろ」2023年11月28日",
          sourceHref: FELISSIMO_URL,
        },
        {
          kind: "prose",
          paragraphs: [
            "りんごジュースには、色や味が変わる酸化を防ぐため、酸化防止剤としてビタミンCを入れるのが、技術者にとっての常識でした。けれど、りんごをかじる人にとっては、不思議なことに思えたのです。",
            "ここから、空気にふれさせずに搾る方法が探られました。密閉した装置の中でりんごを搾れば、酸化防止剤を入れずにすみます。機械ができ、納得のいく品質に届くまで、10年以上の月日がかかりました。",
            "こうして2004年（平成16年）、密閉搾り「旬の林檎」が生まれます。2006年には青森県と全国のふるさと食品コンクールで賞を受け、2007年には国産で初めて、りんごストレートピュアジュースの特定JASに認められました。",
          ],
        },
      ],
    },
    {
      tone: "paper",
      labelledBy: "aoren-chapter-3",
      blocks: [
        {
          kind: "chapterHead",
          id: "aoren-chapter-3",
          number: "03",
          title: "霜とひょうの春から生まれた「希望の雫」",
        },
        {
          kind: "figure",
          image: AOREN_PHOTOS.fujiRed,
          layout: "wide",
          aspectRatio: "16 / 10",
        },
        {
          kind: "prose",
          paragraphs: [
            "2008年（平成20年）、青森のりんごは春先の霜とひょうで大きな被害を受けました。生食用として出荷できないりんごが、たくさん出てしまったのです。",
            "丹精して育てたりんごを食べてもらえず、収入も減る。それでは「もう農家を辞めたい」と思われてしまうかもしれない。JAアオレンは、出荷できないりんごをすべて買い取ることにしました。そして、いちばん品質の高い密閉搾りでジュースにし、農家に返そうとしました。翌年以降も希望を捨てずに農業を続けてほしい。そのエールを込めて、ジュースは「希望の雫」と名づけられました。ラベルには、弘前公園の桜があしらわれています。",
            "集まったりんごを搾ると、2年は保てそうな量の在庫が倉庫に積み上がりました。ところが発売すると、全国から青森を応援する人が集まり、在庫は1年ですっかりなくなりました。売り切れたあとも「希望の雫はもうないのですか」という声が届き続け、やがて再販が決まります。",
          ],
        },
        {
          kind: "seasons",
          heading: "りんごの1年",
          items: [
            { period: "1〜3月", title: "剪定", description: "枝の形を整え、春を待つ" },
            { period: "5月", title: "花と授粉", description: "りんごの花が咲き、実になる準備が進む" },
            { period: "6〜7月", title: "摘果と袋かけ", description: "実を間引き、中生・晩生の実に袋をかける" },
            {
              period: "8〜11月",
              title: "収穫",
              description: "傷がつかないよう、一つ一つ丁寧に収穫する",
              highlight: true,
            },
          ],
        },
      ],
    },
    {
      tone: "tint",
      labelledBy: "aoren-chapter-4",
      blocks: [
        {
          kind: "chapterHead",
          id: "aoren-chapter-4",
          number: "04",
          title: "農家が、来年も農業を続けられるように",
        },
        {
          kind: "figure",
          image: AOREN_PHOTOS.greenApples,
          layout: "wide",
          aspectRatio: "3 / 2",
        },
        {
          kind: "prose",
          paragraphs: [
            "1991年（平成3年）9月、台風19号が青森県に上陸し、りんごが落ちるなどの大きな被害が出ました。この年、JAアオレンは通常の2倍以上の加工用りんごを受け入れ、生産者を支えました。2008年の受け入れ量は、過去最高の3万6千トンでした。",
            "橋本さんは、こう話しています。",
          ],
        },
        {
          kind: "quote",
          quote: "「わたしたちの存在意義は、農家さんに農業を続けていただくことです」",
          speaker: "JAアオレン 橋本さん",
          sourceLabel: "出典：フェリシモ「このごろ」2023年11月28日",
          sourceHref: FELISSIMO_URL,
        },
        {
          kind: "spread",
          paragraphs: [
            "生食用として売れなかったりんごも、ジュースにすれば全国へ届けられます。搾ったあとに残るかすも、乾かして家畜のえさに使われています。りんごを余さず生かす工夫が、いまも続いています。",
            "りんごの味は、年や時期によって変わります。そのため、搾った果汁のブレンドをその都度調整しているそうです。橋本さんは「ワインのように、その年の味があり面白いです」と話しています。",
          ],
          image: AOREN_PHOTOS.cherryBlossoms,
          aspectRatio: "3 / 2",
        },
      ],
    },
  ],
  drinksChapter: {
    number: "05",
    title: "JAアオレンのドリンク",
    lead: "密閉搾りの「旬の林檎」や「希望の雫」をはじめ、青森のりんごから生まれたJAアオレンのドリンクを並べました。集まりのテーブルに、りんご園の秋をどうぞ。",
    showcaseLabel: "JAアオレンのドリンク",
    columns: 4,
    bannerImage: {
      image: AOREN_PHOTOS.earlySpring,
      layout: "wide",
      aspectRatio: "3 / 2",
    },
  },
  sources: [
    { label: "JAアオレン「JAアオレンのあゆみ」", href: "https://www.aoren.or.jp/company/history" },
    { label: "JAアオレン「施設見学のご案内」", href: "https://www.aoren.or.jp/visit/" },
    { label: "JAアオレン トップページ", href: "https://www.aoren.or.jp/" },
    {
      label: "フェリシモ「このごろ」（2023年11月28日）「りんご産業のピンチを救う！密閉搾りへの挑戦 青森のりんごジュース編.２」",
      href: FELISSIMO_URL,
    },
    { label: "青森県庁「農林水産業」", href: "https://www.pref.aomori.lg.jp/kids/05_agriculture.html" },
    { label: "青森りんご公式サイト「青森りんごの生産量」", href: "https://www.aomori-ringo.or.jp/overview/volume/" },
    { label: "青森りんご公式サイト「青森りんごの歴史」", href: "https://www.aomori-ringo.or.jp/overview/history/" },
    { label: "青森りんご公式サイト「りんごが収穫できるまで」", href: "https://www.aomori-ringo.or.jp/method/" },
  ],
  photoCredits: [
    { subject: "ヒーロー（岩木山のふもとのりんご園・秋）", ...AOREN_PHOTOS.orchardIwaki.credit },
    { subject: "第1章（りんご畑のわきを流れる土淵堰と岩木山）", ...AOREN_PHOTOS.dobuchiCanal.credit },
    { subject: "第3章（弘前市岩木の赤いふじ）", ...AOREN_PHOTOS.fujiRed.credit },
    { subject: "第4章（弘前市小友のりんご園の青いりんご）", ...AOREN_PHOTOS.greenApples.credit },
    { subject: "第4章の補助（弘前の桜並木と岩木山）", ...AOREN_PHOTOS.cherryBlossoms.credit },
    { subject: "第5章・結び（初春の岩木山とりんご畑）", ...AOREN_PHOTOS.earlySpring.credit },
  ],
  derivativeNotice:
    "※CC BY-SA ライセンスの写真（岩木山のふもとのりんご園・秋／弘前市岩木の赤いふじ／初春の岩木山とりんご畑）はリサイズおよび WebP 変換を行って掲載しており、加工画像にもそれぞれ同一のライセンス（CC BY-SA 3.0 / CC BY-SA 4.0）が適用されます。",
};
