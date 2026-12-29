/**
 * つくり手（生産者・メーカー）ごとのストーリーページ /maker/<slug>/ と、
 * ドリンクページの「産地とつくり手」欄のデータ。
 * 事実は各つくり手の公式ページで確かめたものだけ。出典は sources に残す。
 * 公式の文章は写さず、事実だけを取り出して書き直している。
 */

import type { Drink } from "./drinks";

export type ProducerSource = {
  label: string;
  href: string;
  /** The official shop sells this product at the same URL, so the link is a buy link (rel=sponsored). */
  shop?: boolean;
};

export type Producer = {
  slug: string;
  /** 産地の名前。ページのいちばん上に大きく出す。 */
  place: string;
  /** 産地の名前の改行位置。長い名前が途中で折れないようにする。 */
  placeLines?: readonly string[];
  /** 見出しの下に添える、産地の読みや地域。 */
  placeNote?: string;
  name: string;
  /** 正式名称。name と違うときだけ。 */
  legalName?: string;
  metaTitle: string;
  description: string;
  lead: string;
  paragraphs: readonly string[];
  /** ページ上部に静物を並べるドリンク。 */
  heroSlugs: readonly string[];
  sources: readonly ProducerSource[];
};

export type DrinkOrigin = {
  producer: string;
  /** 産地。つくり手の産地と違うときだけ書く。 */
  place?: string;
  /** そのドリンクならではの一行。公式で確かめられないときは省く。 */
  line?: string;
};

export const PRODUCERS: readonly Producer[] = [
  {
    slug: "ehime-inryo",
    place: "愛媛県",
    name: "えひめ飲料",
    metaTitle: "えひめ飲料と愛媛のみかん｜産地とつくり手",
    description:
      "愛媛県のえひめ飲料を紹介します。「ポンジュース」のふるさとである愛媛で、みかんなどの果実を育てるところから加工まで手がけてきました。愛媛県産みかんのストレート果汁など、えひめ飲料のドリンクも並べています。",
    lead: "太陽と潮風、そして段々畑。",
    paragraphs: [
      "えひめ飲料は、「ポンジュース」のふるさとである愛媛の会社です。みかんや伊予柑を育てるところから、収穫、加工まで。果実にずっと関わってきました。",
      "果汁の加工を始めたのは昭和27年。いまのえひめ飲料になったのは平成15年。",
      "ポン 愛媛みかんストレートは、愛媛県産のうんしゅうみかんだけ。濃縮はしていません。",
    ],
    heroSlugs: ["pom-mikan-straight-780", "pom-harehime-190", "pom-kawachi-190"],
    sources: [
      { label: "えひめ飲料 会社理念", href: "https://www.ehime-inryo.co.jp/company/philosophy.html" },
      { label: "えひめ飲料 ご挨拶", href: "https://www.ehime-inryo.co.jp/company/" },
      { label: "ポン 愛媛みかんストレート", href: "https://www.ehime-inryo.co.jp/products/pure-juice/101350.html" },
    ],
  },
  {
    slug: "kimino",
    place: "日本の果樹園",
    placeLines: ["日本の", "果樹園"],
    name: "KIMINO",
    metaTitle: "KIMINOと日本の果樹園｜産地とつくり手",
    description:
      "KIMINOは、自分たちのことを日本の農家であり、つくり手だと紹介しています。本当に必要なものだけを使う「簡素」という考えと、青森のりんご、和歌山のみかん、山梨の白桃を使ったドリンクを紹介します。",
    lead: "果樹園から、一本へ。",
    paragraphs: [
      "KIMINOは、自分たちのことを「日本の農家であり、つくり手」と紹介しています。大事にしているのは「簡素」。本当に必要なものだけを使う、という考えです。",
      "原料は、自社の畑から。同じ考えを持つ、小さな家族農家からも届きます。収穫は、果実がいちばん実るころを見極めて行います。",
      "産地は果実ごとに違います。りんごは青森県、みかんは和歌山、白桃は山梨県。水は兵庫県の水です。",
    ],
    heroSlugs: ["kimino-ringo", "kimino-yuzu", "kimino-mikan"],
    sources: [
      { label: "KIMINO 私たちについて", href: "https://jp.kimino.com/pages/about" },
      { label: "KIMINO RINGOスパークリングジュース", href: "https://jp.kimino.com/products/ringo-sparkling-juice" },
      { label: "KIMINO MIKANスパークリングジュース", href: "https://jp.kimino.com/products/mikan-sparking-juice", shop: true },
      { label: "KIMINO MOMOスパークリングジュース", href: "https://jp.kimino.com/products/%E3%82%82%E3%82%82-%E3%82%B9%E3%83%91%E3%83%BC%E3%82%AF%E3%83%AA%E3%83%B3%E3%82%B0%E3%82%B8%E3%83%A5%E3%83%BC%E3%82%B9", shop: true },
    ],
  },
  {
    slug: "aoren",
    place: "青森県",
    name: "JAアオレン",
    legalName: "青森県農村工業農業協同組合連合会",
    metaTitle: "JAアオレンと青森のりんご｜産地とつくり手",
    description:
      "JAアオレンは、青森県産の農産物を加工して届ける組織です。青森の生産者が育てたりんごと、独自の「密閉搾り」で搾ったりんごジュース、JAアオレンのドリンクを紹介します。",
    lead: "青森のりんごから。",
    paragraphs: [
      "正式名称は青森県農村工業農業協同組合連合会で、青森県でとれた農産物を加工し、販売しています。",
      "使うのは、青森の生産者が育てたりんご。搾り方は、JAアオレン独自の「密閉搾り」。りんごの持ち味を引き出すための製法です。",
      "りんごジュースは、搾る量も売る量も、国内で最大級です。",
    ],
    heroSlugs: ["aoren-shun-ringo-195", "aoren-kibou-280", "aoren-sansha-sealed-195"],
    sources: [
      { label: "JAアオレン トップページ", href: "https://www.aoren.or.jp/" },
      { label: "JAアオレン 旬の林檎", href: "https://www.aoren.or.jp/products/p001.html" },
    ],
  },
  {
    slug: "ringo-work",
    place: "青森県板柳町",
    placeLines: ["青森県", "板柳町"],
    name: "りんごワーク研究所",
    legalName: "一般財団法人板柳町産業振興公社",
    metaTitle: "りんごワーク研究所と板柳町のりんご｜産地とつくり手",
    description:
      "りんごワーク研究所は、青森県板柳町にあります。町の産業振興公社が運営し、板柳町の完熟りんごを皮から種まで丸ごと搾ったストレート果汁をつくっています。りんごワーク研究所のドリンクも並べています。",
    lead: "皮から、種まで。",
    paragraphs: [
      "りんごワーク研究所は青森県板柳町にあり、一般財団法人板柳町産業振興公社が運営しています。板柳町の完熟りんごを、皮から種まで丸ごと搾るのが、この研究所のジュースです。",
      "看板は、オリジナルテイストです。木の上で熟した紅玉を中心に数種類のりんごを合わせたストレート果汁で、りんごワーク研究所ができた当初から、ずっとつくられてきた代表の一本です。",
      "スウィートテイストは、スターキングが中心。甘みが濃い一本です。",
    ],
    heroSlugs: ["ringowork-original-720", "ringowork-sweet-720", "ringowork-cool-apple-230"],
    sources: [
      {
        label: "オリジナルテイスト 720ml（公式ショップのアーカイブ、2026年4月）",
        href: "http://web.archive.org/web/20260423033855/https://www.ringo-work.com/products/detail.php?product_id=432",
      },
      {
        label: "スウィートテイスト 720ml（公式ショップのアーカイブ、2026年4月）",
        href: "http://web.archive.org/web/20260423031013/https://www.ringo-work.com/products/detail.php?product_id=433",
      },
    ],
  },
  {
    slug: "umaji",
    place: "高知県馬路村",
    placeLines: ["高知県", "馬路村"],
    name: "馬路村農業協同組合",
    metaTitle: "馬路村農協と高知県馬路村のゆず｜産地とつくり手",
    description:
      "高知県馬路村は、面積の96％が山林の村です。少ない農地の段々畑でゆずを育て、馬路村農業協同組合がゆずを搾って届けてきました。ゆずサイダー馬路村など、馬路村のドリンクも紹介します。",
    lead: "山の村、馬路村。",
    paragraphs: [
      "村の面積の96％は山林です。農地は少なく、ゆずは段々畑で育っています。",
      "馬路村農業協同組合は、昔からこの地のゆずを搾り、果汁を届けてきました。その後は、ゆずを使った商品づくりにも力を入れてきました。",
      "村の農家はみな、化学系の肥料や農薬、除草剤を使わないゆずづくりに取り組んでいます。",
    ],
    heroSlugs: ["umaji-yuzu-cider-280"],
    sources: [
      { label: "馬路村農業協同組合の概要", href: "https://www.yuzu.or.jp/ext/company.html" },
      { label: "ゆずサイダー馬路村", href: "https://www.yuzu.or.jp/category/7/203730.html", shop: true },
    ],
  },
  {
    slug: "kimura",
    place: "静岡県吉田町",
    placeLines: ["静岡県", "吉田町"],
    name: "木村飲料",
    legalName: "木村飲料株式会社",
    metaTitle: "木村飲料と吉田町のサイダー｜産地とつくり手",
    description:
      "静岡県榛原郡吉田町の木村飲料を紹介します。大井川の地下水が豊かな町で1947年からラムネやサイダーを作り続け、アイデアから最短2週間で商品を生み出すつくり手です。木村飲料のドリンクも並べています。",
    lead: "思いついたら、まずつくってみる。",
    paragraphs: [
      "静岡県榛原郡吉田町は、大井川の近くにあります。地下水が豊かで、水が大切な清涼飲料の製造に向いた場所です。",
      "木村飲料が清涼飲料水を作り始めたのは1947年。吉田工場では、昔ながらの反転式によるびん入りラムネづくりを続けています。",
      "アイデアから商品になるまで早くて2週間。思いついたらすぐ試作し、おいしさを確かめてから世に出しています。",
    ],
    heroSlugs: ["kimura-mikan-cider", "kimura-fuji-yuzu", "kimura-shizuoka-340"],
    sources: [
      { label: "木村飲料「ヒストリー」", href: "https://www.kimura-drink.net/company/history/" },
      { label: "木村飲料「会社概要」", href: "https://www.kimura-drink.net/company/outline/" },
      {
        label: "日本ガラスびん協会「広報委員会取材レポート 木村飲料株式会社様」（2026年2月4日）",
        href: "https://glassbottle.org/glassbottlenews/6329",
      },
    ],
  },
  {
    slug: "tominaga",
    place: "神戸市",
    name: "富永貿易",
    legalName: "富永貿易株式会社",
    metaTitle: "富永貿易と神戸居留地｜産地とつくり手",
    description:
      "神戸市の富永貿易を紹介します。1923年に青果物の輸出から始まり、円高を機に輸入と飲料づくりへ舵を切って「神戸居留地」を生み出した貿易商社です。神戸居留地や神戸茶房など、富永貿易のドリンクも並べています。",
    lead: "安くても、中身はごまかさない。",
    paragraphs: [
      "富永貿易は1923年、神戸で青果物と海産物の輸出から始まりました。1985年の円高をきっかけに、韓国からの空き缶の輸入へと事業を広げます。",
      "1994年にはオリジナルブランド「神戸居留地」を発売。広告宣伝を行わずに価格を抑えながら、中身の品質にこだわって作り続けています。",
      "国内の協力工場と組み、神戸居留地や神戸茶房のほか、アーマッドティーなど海外ブランドも届けています。",
    ],
    heroSlugs: ["kobe-cider-250", "kobe-orange100-185", "kobe-chabo-oolong-185"],
    sources: [
      { label: "富永貿易「沿革・歴史」", href: "https://tominaga.co.jp/company/history.html" },
      { label: "富永貿易 創業100周年", href: "https://www.tominaga.co.jp/100th" },
    ],
  },
  {
    slug: "dydo",
    place: "大阪市",
    name: "ダイドードリンコ",
    legalName: "ダイドードリンコ株式会社",
    metaTitle: "ダイドードリンコと大阪・中之島｜産地とつくり手",
    description:
      "大阪・中之島に本社を置くダイドードリンコを紹介します。置き薬の事業から自動販売機へ広がり、朝いちばんの味見を重ねて「ダイドーブレンドコーヒー」を生んだつくり手です。ダイドードリンコのドリンクも並べています。",
    lead: "朝いちばんの舌で、缶コーヒーをそろえた。",
    paragraphs: [
      "大阪・中之島に本社を置くダイドードリンコは、置き薬の事業から始まり、自動販売機でドリンクを届けてきました。",
      "1975年に生まれた「ダイドーブレンドコーヒー」は、ホテルのドリップコーヒーの味を目指し、5種類以上の豆を配合して作られました。",
      "工場ごとの水の違いに合わせて味をそろえるため、開発した人たちは舌がいちばん敏感な朝にサンプルを飲み比べました。",
    ],
    heroSlugs: ["dydo-blend-original-185", "dydo-demitasti-150", "dydo-fruit-ole"],
    sources: [
      { label: "ダイドードリンコ「ダイドードリンコの歴史」", href: "https://www.dydo.co.jp/corporate/history/" },
      { label: "ダイドードリンコ「会社概要」", href: "https://www.dydo.co.jp/corporate/profile/" },
    ],
  },
  {
    slug: "kirin",
    place: "横浜",
    name: "キリンビバレッジ",
    legalName: "キリンビバレッジ株式会社",
    metaTitle: "キリンビバレッジと横浜｜産地とつくり手",
    description:
      "キリンビバレッジのつくり手の物語を紹介します。1928年に横浜の工場で無色透明の「キリンレモン」を生み、1986年には「午後の紅茶」を世に出した開発の歩みと、キリンビバレッジのドリンクを並べています。",
    lead: "色をつけない、という約束から始まった。",
    paragraphs: [
      "1928年、キリンブランド初の清涼飲料「キリンレモン」が横浜で生まれました。色のついた飲料が主流だった時代に、人工色素を使わない無色透明を貫きました。",
      "1986年には、冷めても白くにごらない「クリアアイスティー製法」を生み出し、日本初のペットボトル入り紅茶飲料「キリン 午後の紅茶」を発売しました。",
      "キリンレモンや午後の紅茶、小岩井のジュースなど、長く親しまれてきた一本を作り続けています。",
    ],
    heroSlugs: ["kirin-lemon-500", "gogo-straight-tea-500", "koiwai-junsui-ringo-430"],
    sources: [
      {
        label: "キリンジャーナル（2026年3月16日）「キリン初の清涼飲料 キリンレモンが守り続けた品質本位」",
        href: "https://www.kirin.co.jp/journal/others/stories/20260316_01",
      },
      {
        label: "キリンジャーナル（2024年6月18日）「商品ブランドの歴史：キリン 午後の紅茶」",
        href: "https://www.kirin.co.jp/journal/others/stories/20240618_01/",
      },
    ],
  },
  {
    slug: "pokka-sapporo",
    place: "名古屋",
    name: "ポッカサッポロ",
    legalName: "ポッカサッポロフード&ビバレッジ株式会社",
    metaTitle: "ポッカサッポロと名古屋｜産地とつくり手",
    description:
      "名古屋で生まれたポッカサッポロフード&ビバレッジを紹介します。寒い日の養老サービスエリアでのひらめきから、缶入りのポッカコーヒーと冷温式の自販機を生んだ歩みと、ポッカサッポロのドリンクを並べています。",
    lead: "寒い日のサービスエリアで、ひらめいた。",
    paragraphs: [
      "名古屋でレモンの会社として始まったポッカと、1909年発売の「シトロン」の流れをくむサッポロ飲料が一緒になり、ポッカサッポロフード&ビバレッジが生まれました。",
      "1969年、寒い日の養老サービスエリアでのひらめきから開発が始まり、飲み比べて見つけた55度とともに、1972年に缶入りの「ポッカコーヒー」が発売されました。",
      "1973年には冷温式の自動販売機が登場し、夏は冷たく冬は温かく飲める缶コーヒーを全国へ広げました。",
    ],
    heroSlugs: ["pokka-coffee-au-lait-190", "pokka-napolin-470", "pokka-chiran-tea"],
    sources: [
      { label: "ポッカサッポロ「会社概要・事業内容など」", href: "https://www.pokkasapporo-fb.jp/company/info/" },
    ],
  },
];

/**
 * ドリンクごとの産地とつくり手。つくり手ページがあるメーカーのドリンクを紐づける。
 * 一行は公式の商品ページか、公式ページから取った原材料（data/drink-facts.json）による。
 */
export const DRINK_ORIGINS: Readonly<Record<string, DrinkOrigin>> = {
  // えひめ飲料
  "pom-mikan-straight-780": { producer: "ehime-inryo", line: "愛媛県産うんしゅうみかんのストレート果汁" },
  "pom-harehime-190": { producer: "ehime-inryo", line: "愛媛県産はれひめのストレート果汁" },
  "pom-kawachi-190": { producer: "ehime-inryo", line: "愛媛県産河内晩柑のストレート果汁" },
  "pom-mikan-190": { producer: "ehime-inryo", line: "愛媛県産うんしゅうみかんの果汁" },
  "pom-gyutto-momo": { producer: "ehime-inryo", line: "スペイン産のももを使った、果汁25％のドリンク" },
  "pom-gyutto-mikan": { producer: "ehime-inryo", line: "うんしゅうみかんの果汁に糖類を合わせた、果汁30％のドリンク" },
  "pom-juice-280": { producer: "ehime-inryo", line: "国産うんしゅうみかんとオレンジの果汁" },
  "pom-juice-200": { producer: "ehime-inryo", line: "国産うんしゅうみかんとオレンジの果汁" },
  "pom-pon-juice-800": { producer: "ehime-inryo", line: "国産うんしゅうみかんとオレンジの果汁" },
  "pom-juice-1000": { producer: "ehime-inryo", line: "国産うんしゅうみかんとオレンジの果汁" },
  "pom-sparkling": { producer: "ehime-inryo", line: "ブラジル産オレンジと国産うんしゅうみかんの果汁に、炭酸を合わせたドリンク" },
  "pom-grape-800": { producer: "ehime-inryo", line: "チリやアメリカなどのぶどうを使った果汁" },
  "pom-apple-800": { producer: "ehime-inryo", line: "スペインやトルコなどのりんごを使った果汁" },
  "pom-iyokan-125": { producer: "ehime-inryo", line: "国産のうんしゅうみかんといよかんの果汁" },
  "pom-toki-190": { producer: "ehime-inryo", place: "青森県", line: "青森県産りんごのトキを使った果汁" },
  "pom-jonagold-190": { producer: "ehime-inryo", place: "青森県", line: "青森県産りんごのジョナゴールドを使った果汁" },
  "pom-kokusan-190": { producer: "ehime-inryo", line: "青森県のりんご、愛媛県のみかんとレモン、北海道のにんじん" },
  "pom-ashita-mikan": { producer: "ehime-inryo", line: "国産うんしゅうみかんの果汁" },
  "pom-mugicha-600": { producer: "ehime-inryo", line: "国産の六条大麦でつくった麦茶" },
  "pom-ocha-500": { producer: "ehime-inryo", line: "国産の緑茶でつくったお茶" },
  "pom-kuro-oolong": { producer: "ehime-inryo", line: "中国産の烏龍茶" },

  // KIMINO
  "kimino-yuzu": { producer: "kimino", line: "手で摘み取ったゆずと、兵庫県の水、有機さとうきび" },
  "kimino-ringo": { producer: "kimino", place: "青森県", line: "青森県産のりんごと、兵庫県の水" },
  "kimino-mikan": { producer: "kimino", place: "和歌山", line: "和歌山で手摘みされたみかんと、兵庫の水、有機さとうきび" },
  "kimino-momo": { producer: "kimino", place: "山梨県", line: "山梨県産の手摘み白桃と、兵庫県の水、有機きび砂糖" },
  "kimino-ume": { producer: "kimino", line: "手で摘み取ったうめと、兵庫県の水、有機さとうきび" },
  "kimino-ringo-water": { producer: "kimino", place: "青森県", line: "青森で手摘みしたりんごの果汁と、西日本の水。砂糖は入っていません" },
  "kimino-mikan-water": { producer: "kimino", place: "和歌山", line: "和歌山で手摘みしたみかんの果汁と、西日本の水。砂糖は入っていません" },
  "kimino-yuzu-water": { producer: "kimino", line: "手摘みのゆずの果汁と、西日本の水。砂糖は入っていません" },
  "kimino-momo-water": { producer: "kimino", place: "山梨県", line: "山梨県で手摘みしたももの果汁と、西日本の水。砂糖は入っていません" },
  "kimino-ume-water": { producer: "kimino", place: "和歌山県", line: "和歌山県で手摘みされたうめの果汁と、西日本の水" },
  "kimino-hojicha": { producer: "kimino", place: "静岡県掛川", line: "静岡県掛川産の茶葉を焙じたほうじ茶" },
  "kimino-sencha": { producer: "kimino", place: "静岡県掛川", line: "静岡県掛川産の茶葉を蒸した煎茶" },

  // JAアオレン
  "aoren-shun-ringo-195": { producer: "aoren", line: "青森県産の王林とふじだけで搾ったストレート果汁" },
  "aoren-sansha-sealed-195": { producer: "aoren", line: "青森県産のふじに、紅玉を15％合わせたストレート果汁" },
  "aoren-kibou-280": { producer: "aoren", line: "青森県産りんごの品種を合わせたストレート果汁" },
  "aoren-momo100-195": { producer: "aoren", line: "青森県産の桃だけを使った、果汁100％のももジュース" },
  "aoren-shine-280": { producer: "aoren", line: "青森県産のシャインマスカットを使ったドリンク" },
  "aoren-apple-shower-250": { producer: "aoren", line: "青森県産りんごの果汁を25％使った炭酸飲料" },
  "aoren-nebula-sealed-195": { producer: "aoren", line: "青森県産りんごのストレート果汁" },
  "aoren-neputa-sealed-195": { producer: "aoren", line: "りんごのストレート果汁" },
  "aoren-tachineputa-sealed-195": { producer: "aoren", line: "りんごのストレート果汁" },
  "aoren-nebula-regular-195": { producer: "aoren", line: "青森県産りんごの果汁100％" },
  "aoren-tsugaru-kanjuku-1000": { producer: "aoren", line: "青森県産りんごの「つがる」だけを使ったストレート果汁" },
  "aoren-kibou-blend-1000": { producer: "aoren", line: "青森県産りんごの果汁" },
  "aoren-tsugaru-straight-1000": { producer: "aoren", line: "青森県産りんごのストレート果汁" },
  "aoren-nebula-pack-1000": { producer: "aoren", line: "青森県産りんごの果汁100％" },
  "aoren-fuji-280": { producer: "aoren", line: "青森県産りんごの「ふじ」だけを使った果汁100％" },
  "aoren-momo-280": { producer: "aoren", line: "青森県産のももを使った、果汁15％のドリンク" },
  "aoren-apple-carrot-1000": { producer: "aoren", line: "青森県産のりんごとにんじんを使った、果汁70％のドリンク" },

  // りんごワーク研究所
  "ringowork-original-720": { producer: "ringo-work", line: "紅玉を中心に合わせた、板柳町の完熟りんごのストレート果汁" },
  "ringowork-sweet-720": { producer: "ringo-work", line: "スターキングを中心に合わせた、板柳町の完熟りんごのストレート果汁" },
  "ringowork-original-180": { producer: "ringo-work", line: "紅玉を中心に合わせた、板柳町の完熟りんごのストレート果汁" },
  "ringowork-sweet-180": { producer: "ringo-work", line: "スターキングを中心に合わせた、板柳町の完熟りんごのストレート果汁" },
  "ringowork-refresh-720": { producer: "ringo-work", line: "板柳町の完熟りんごのストレート果汁" },
  "ringowork-refresh-180": { producer: "ringo-work", line: "板柳町の完熟りんごのストレート果汁" },
  "ringowork-cool-apple-230": { producer: "ringo-work" },

  // 馬路村農業協同組合
  "umaji-yuzu-cider-280": { producer: "umaji", line: "高知県産のゆずとはちみつに、炭酸を合わせたサイダー" },
  "umaji-gokkun-180": { producer: "umaji", line: "ゆずと、はちみつと、水だけでつくったゆずドリンク" },

  // 木村飲料
  "kimura-shizuoka-cola": { producer: "kimura" },
  "kimura-fujisan-cider": { producer: "kimura" },
  "kimura-mikan-cider": { producer: "kimura" },
  "kimura-fuji-yuzu": { producer: "kimura" },
  "kimura-yamanashi-budo": { producer: "kimura" },
  "kimura-momo-cider": { producer: "kimura" },
  "kimura-wasabi-ginger": { producer: "kimura" },
  "kimura-fujisan-ramune": { producer: "kimura" },
  "kimura-izu-lemon": { producer: "kimura" },
  "kimura-mikan-cola": { producer: "kimura" },
  "kimura-strongsoda": { producer: "kimura" },
  "kimura-mikan100-200": { producer: "kimura" },
  "kimura-shine-muscat": { producer: "kimura" },
  "kimura-ichigo-cider": { producer: "kimura" },
  "kimura-akafuji": { producer: "kimura" },
  "kimura-corn-cider": { producer: "kimura" },
  "kimura-rose-cider": { producer: "kimura" },
  "kimura-banana-cider": { producer: "kimura" },
  "kimura-muskmelon": { producer: "kimura" },
  "kimura-kiwi-cider": { producer: "kimura" },
  "kimura-meloncream": { producer: "kimura" },
  "kimura-currypan": { producer: "kimura" },
  "kimura-melonpan": { producer: "kimura" },
  "kimura-fukuneko": { producer: "kimura" },
  "kimura-shizuoka-340": { producer: "kimura" },
  "kimura-shizuoka-beach": { producer: "kimura" },
  "kimura-curry-ramune": { producer: "kimura" },
  "kimura-biidama": { producer: "kimura" },
  "kimura-miso-cola": { producer: "kimura" },
  "kimura-chibimaru": { producer: "kimura" },
  "kimura-sakura-cola": { producer: "kimura" },
  "kimura-tokaido-340": { producer: "kimura" },
  "kimura-shizuoka-cha-cola-240": { producer: "kimura" },
  "kimura-fujisancho-cola-240": { producer: "kimura" },
  "kimura-banana-ramune-250": { producer: "kimura" },
  "kimura-prb-ramune-250": { producer: "kimura" },

  // 富永貿易
  "kobe-las-lemonlime-350": { producer: "tominaga" },
  "kobe-shikuwasa-soda-185": { producer: "tominaga" },
  "kobe-lemonade-soda-185": { producer: "tominaga" },
  "kobe-cider-250": { producer: "tominaga" },
  "kobe-tansan-lemon-500": { producer: "tominaga" },
  "kobe-orange100-185": { producer: "tominaga" },
  "kobe-chabo-oolong-185": { producer: "tominaga" },
  "kobe-chabo-jasmine-500": { producer: "tominaga" },
  "kobe-goma-mugicha-500": { producer: "tominaga" },
  "ahmad-earlgrey-500": { producer: "tominaga" },
  "ahmad-peach-500": { producer: "tominaga" },
  "kobe-grape100-185": { producer: "tominaga" },
  "kobe-grape-bitan-185": { producer: "tominaga" },
  "kobe-black-185": { producer: "tominaga" },
  "kobe-las-cola-350": { producer: "tominaga" },
  "kobe-gatsun-185": { producer: "tominaga" },

  // ダイドードリンコ
  "dydo-wano-lemon": { producer: "dydo" },
  "dydo-wano-yuzu": { producer: "dydo" },
  "dydo-fukkoku-lemon": { producer: "dydo" },
  "dydo-frisk-ll": { producer: "dydo" },
  "dydo-mistio-pine": { producer: "dydo" },
  "dydo-mistio-lychee": { producer: "dydo" },
  "dydo-peach-nectar": { producer: "dydo" },
  "dydo-saratto-orange": { producer: "dydo" },
  "dydo-yuzuremon-280": { producer: "dydo" },
  "dydo-fruit-ole": { producer: "dydo" },
  "dydo-mugicha-600": { producer: "dydo" },
  "dydo-hanocha-525": { producer: "dydo" },
  "dydo-hanocha-280": { producer: "dydo" },
  "dydo-jasmine-525": { producer: "dydo" },
  "dydo-hatomugi-500": { producer: "dydo" },
  "dydo-rilakkuma-cha": { producer: "dydo" },
  "dydo-houji-280": { producer: "dydo" },
  "dydo-mistio-grape": { producer: "dydo" },
  "dydo-gyugyutto-grape": { producer: "dydo" },
  "dydo-berry-water": { producer: "dydo" },
  "dydo-energy-gym": { producer: "dydo" },
  "dydo-chocola-light": { producer: "dydo" },
  "dydo-miu-lemon-orange-550": { producer: "dydo" },
  "dydo-waka-yuzuremon-500": { producer: "dydo" },
  "dydo-houji-410": { producer: "dydo" },
  "dydo-purushu-grape-280": { producer: "dydo" },
  "dydo-zeppin-bitou-185": { producer: "dydo" },
  "dydo-demitasti-150": { producer: "dydo" },
  "dydo-blend-original-185": { producer: "dydo" },

  // キリンビバレッジ
  "tropicana-orange-250": { producer: "kirin" },
  "afternoon-milk-tea": { producer: "kirin" },
  "kirin-lemon-500": { producer: "kirin" },
  "kirin-lemon-soda-500": { producer: "kirin" },
  "mets-clear-grapefruit-480": { producer: "kirin" },
  "mets-lemon-squash-480": { producer: "kirin" },
  "tropicana-apple-250": { producer: "kirin" },
  "tropicana-mango-blend-250": { producer: "kirin" },
  "tropicana-pineapple-250": { producer: "kirin" },
  "koiwai-junsui-mikan-430": { producer: "kirin" },
  "koiwai-junsui-ringo-430": { producer: "kirin" },
  "gogo-lemon-tea-500": { producer: "kirin" },
  "gogo-straight-tea-500": { producer: "kirin" },
  "gogo-yuzu-tea-400": { producer: "kirin" },
  "namacha-525": { producer: "kirin" },
  "namacha-hojicha-525": { producer: "kirin" },
  "tropicana-grape-250": { producer: "kirin" },
  "koiwai-junsui-grape-430": { producer: "kirin" },
  "kirin-lemon-350-can": { producer: "kirin" },
  "fire-black-185": { producer: "kirin" },
  "fire-hikitate-bito-185": { producer: "kirin" },
  "fire-zeitaku-cafe-au-lait-185": { producer: "kirin" },
  "mets-black-350": { producer: "kirin" },
  "koiwai-milk-cocoa-280": { producer: "kirin" },
  "gogo-unsweetened-500": { producer: "kirin" },

  // ポッカサッポロ
  "pokka-kireto-lemon": { producer: "pokka-sapporo" },
  "pokka-ribbon-citron": { producer: "pokka-sapporo" },
  "pokka-lemon-shizuku": { producer: "pokka-sapporo" },
  "pokka-prune-300": { producer: "pokka-sapporo" },
  "pokka-gyokuro-ocha": { producer: "pokka-sapporo" },
  "pokka-kaga-bouhouji": { producer: "pokka-sapporo" },
  "pokka-nippon-oolong": { producer: "pokka-sapporo" },
  "pokka-sanpin-500": { producer: "pokka-sapporo" },
  "pokka-bluehawaii": { producer: "pokka-sapporo" },
  "pokka-kireto-up": { producer: "pokka-sapporo" },
  "pokka-napolin-190": { producer: "pokka-sapporo" },
  "pokka-napolin-340": { producer: "pokka-sapporo" },
  "pokka-kireto-2700": { producer: "pokka-sapporo" },
  "pokka-kireto-mukumi": { producer: "pokka-sapporo" },
  "pokka-kireto-sugarfree": { producer: "pokka-sapporo" },
  "pokka-clear-lemon": { producer: "pokka-sapporo" },
  "pokka-kireto-wlemon-500": { producer: "pokka-sapporo" },
  "pokka-melon-soda": { producer: "pokka-sapporo" },
  "pokka-mikan-400": { producer: "pokka-sapporo" },
  "pokka-setouchi-lemonade": { producer: "pokka-sapporo" },
  "pokka-gyokuro-275": { producer: "pokka-sapporo" },
  "pokka-lavender-tea": { producer: "pokka-sapporo" },
  "pokka-date-mugicha": { producer: "pokka-sapporo" },
  "pokka-chiran-tea": { producer: "pokka-sapporo" },
  "pokka-hibiscus-tea": { producer: "pokka-sapporo" },
  "pokka-hop-furano": { producer: "pokka-sapporo" },
  "pokka-galana-350": { producer: "pokka-sapporo" },
  "pokka-vitaene-350": { producer: "pokka-sapporo" },
  "pokka-pulemon": { producer: "pokka-sapporo" },
  "pokka-yubari-melon": { producer: "pokka-sapporo" },
  "pokka-napolin-470": { producer: "pokka-sapporo" },
  "pokka-clear-600": { producer: "pokka-sapporo" },
  "pokka-clear-1000": { producer: "pokka-sapporo" },
  "pokka-tsugaru-apple": { producer: "pokka-sapporo" },
  "pokka-guava-500": { producer: "pokka-sapporo" },
  "pokka-sanpin-600": { producer: "pokka-sapporo" },
  "pokka-corn-525": { producer: "pokka-sapporo" },
  "pokka-houjicha-525": { producer: "pokka-sapporo" },
  "pokka-maroyaka-195": { producer: "pokka-sapporo" },
  "pokka-mabroc-ice": { producer: "pokka-sapporo" },
  "pokka-mabroc-lemon": { producer: "pokka-sapporo" },
  "pokka-kireto-525": { producer: "pokka-sapporo" },
  "pokka-corn-275": { producer: "pokka-sapporo" },
  "pokka-prune-900": { producer: "pokka-sapporo" },
  "pokka-powergear": { producer: "pokka-sapporo" },
  "pokka-kireto-900": { producer: "pokka-sapporo" },
  "pokka-pokkapoka-lemon-275": { producer: "pokka-sapporo" },
  "ribbon-citron-1500": { producer: "pokka-sapporo" },
  "ribbon-napolin-1500": { producer: "pokka-sapporo" },
  "pokka-lemon-su-500": { producer: "pokka-sapporo" },
  "pokka-grape-jelly-295": { producer: "pokka-sapporo" },
  "pokka-coffee-black-185": { producer: "pokka-sapporo" },
  "pokka-coffee-au-lait-190": { producer: "pokka-sapporo" },
};

export function producerPath(producer: Pick<Producer, "slug">): string {
  return `/maker/${producer.slug}/`;
}

export function getProducer(slug: string): Producer | undefined {
  return PRODUCERS.find((producer) => producer.slug === slug);
}

export type DrinkProducer = {
  producer: Producer;
  place: string;
  line?: string;
};

/** The producer block for a drink page, or null when the drink is not from one of the five producers. */
export function producerForDrink(slug: string): DrinkProducer | null {
  const origin = DRINK_ORIGINS[slug];
  if (!origin) {
    return null;
  }
  const producer = getProducer(origin.producer);
  if (!producer) {
    throw new Error(`drink ${slug} names an unknown producer ${origin.producer}`);
  }
  return { producer, place: origin.place ?? producer.place, line: origin.line };
}

/**
 * Drinks of one producer: the ones open to search (index scope keep) first, then the rest,
 * each group in catalog order.
 */
export function producerDrinks(producer: Producer, drinks: readonly Drink[], indexable: (slug: string) => boolean): Drink[] {
  const own = drinks.filter((drink) => DRINK_ORIGINS[drink.slug]?.producer === producer.slug);
  return [...own.filter((drink) => indexable(drink.slug)), ...own.filter((drink) => !indexable(drink.slug))];
}
