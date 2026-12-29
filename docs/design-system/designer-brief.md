# 馬路村ストーリーページ デザイナー向け実装指示書

作成日: 2026-12-29  
対象リポジトリ: `umisora/sunsup`（ローカル `/workspace/stylish-pv-growth/tmp-repo`、PR #155 のブランチ `feat/producer-stories` または新ブランチ）  
参照文書:
- デザインシステム案: `/workspace/stylish-pv-growth/design-system/v2-proposal.md`
- 馬路村ストーリー原稿（lint済み）: `/workspace/stylish-pv-growth/design-system/umaji-story.md`
- 写真クレジット・ライセンス記録: `/workspace/stylish-pv-growth/design-system/photo-credits.md`
- 写真ファイル（6枚・1600px）: `/workspace/stylish-pv-growth/design-system/photos/`

---

## 1. デザインの方向性（必達）

1. **「茶色一辺倒」を脱却する**: 現行の `--palette-paper (#f3ebdd)` ベタ塗りから抜け、馬路村の土地の色（山の深い緑・ゆずの黄・安田川の青・土佐漆喰の白）をストーリー面（`[data-surface="story"][data-place="umaji"]`）に適用する。カタログ面（トップ・一覧・ドリンク詳細・場面ページ）のトークンは壊さない。
2. **STYLISH! との一体感**: `SiteHeader`・`SiteFooter`・書体（`Shippori Mincho` / `Zen Kaku Gothic New` / `Cormorant Garamond`）・微細な紙の質感（`body::after`）はサイトとそろえ、「STYLISH! の雑誌特集」として成立させる。
3. **スマホ（390px）最優先**: 390px 幅で見たときに写真が迫力をもって広がり、1スクロールごとに景色と季節の色が移り変わる構成にする。PC（1280px）では広い写真と余白のある 1カラム／非対称 2カラムで雑誌の見開き感を出す。
4. **商品カット中心から「風景・温度・物語」中心へ**: 冒頭でボトルを置かず、まず馬路村の山と川の全景で引き込み、物語を読み終えた末尾で自然に「この村から届く一本（`DrinkShowcase`）」へつなぐ。

---

## 2. 馬路村テーマの色候補値（`[data-surface="story"][data-place="umaji"]`）

| トークン名 | 候補値 | 役割 | コントラスト配慮 |
|---|---|---|---|
| `--story-bg` | `#F8F7F2` | 基調面（土佐漆喰の白） | 本文 `#1F2421` との比率 約14:1 |
| `--story-bg-tint` | `#EEF3EC` | 淡い若葉の帯（第2章・季節帯） | 本文 `#1F2421` との比率 約13:1 |
| `--story-bg-deep` | `#1E3A2F` | 魚梁瀬杉の深い緑（第1章・反転帯） | 反転文字 `#F8F7F2` との比率 約12:1 |
| `--story-ink` | `#1F2421` | 本文の墨色（緑みを帯びた黒） | — |
| `--story-ink-muted` | `#556058` | キャプション・出典・補助ラベル | 白地上で 6:1 以上 |
| `--story-accent` | `#E5A91A` | 完熟ゆずの黄（濃い緑上のアクセント・罫線・アイコン） | 濃い緑 `#1E3A2F` 上で 7:1 以上 |
| `--story-accent-text` | `#8C6200` | 白地／若葉地の上で使うゆず文字色 | 白地上で 5.2:1 以上（WCAG AA） |
| `--story-water` | `#2D6B7E` | 安田川の青（引用の縦線・リンク・区切り） | 白地上で 5.8:1 以上 |
| `--story-scrim` | `linear-gradient(to top, rgb(18 32 26 / 0.78) 0%, rgb(18 32 26 / 0.34) 48%, rgb(18 32 26 / 0.08) 100%)` | ヒーロー写真上の文字保護暗幕 | 写真の明部でも白文字が読めること |

---

## 3. ページの流れとセクション別マッピング

写真は `public/images/makers/umaji/` 等へ配置し、必要に応じ WebP 化・軽量化してよい（CC BY-SA の加工条件はクレジット欄に明記）。

| # | セクション | 背景トーン | 置く写真（`photos/`） | 置く文（`umaji-story.md`） | レイアウト要点（390px → 1280px） |
|---|---|---|---|---|---|
| 1 | **StoryHero** | 全面写真＋`--story-scrim` | `01-umaji-village-valley.jpg`（馬路地区全景・CC0） | アイブロウ／H1「11月、村じゅうがゆずの香りに包まれる。」／サブタイトル／リード | スマホ `min-height: 84svh`、`loading="eager"` `fetchPriority="high"`。下部に文字を重ね、上に抜ける山と川を見せる。 |
| 2 | **導入** | `--story-bg`（漆喰白） | なし（余白で一息つく） | 導入 2段落 | 上下余白たっぷり（スマホ 56px / PC 96px）。本文 `max-width: 38em`、`line-height: 2.0`。 |
| 3 | **第1章：96%が山** | `--story-bg-deep`（山の深い緑） | `02-senbonyama-mountains.jpg`（千本山・CC BY-SA 3.0） | `01｜96％が山、かつては杉を運んだ村`＋`StoryFactsStrip`（96% / 799人 / 約800トン） | 全面（full-bleed）の千本山写真から濃い緑帯へシームレスに接続。数字は `Cormorant Garamond` で大きく、ゆず黄 `#E5A91A` の細線で区切る。 |
| 4 | **第2章：加工品への転換** | `--story-bg-tint`（淡い若葉） | `03-umaji-terraced-fields.jpg`（石垣の段々畑・CC BY-SA 3.0） | `02｜見た目の悪さを、加工品で強みに変えた`＋東谷さんの引用 `StoryQuote` | 写真はスマホでフルブリード、PCで広めのインセット（`max-width: 960px`）。引用ブロックは左に `3px` の `--story-water` 縦線、明朝体で話者・出典を明記。 |
| 5 | **第3章：11月の一斉収穫** | `--story-bg`（漆喰白） | `04-nishikawa-autumn-valley.jpg`（西川渓谷の秋・CC BY 3.0）＋`05-yuzu-raindrops-branch.jpg`（雨露のゆず・CC BY-SA 4.0 ※一般のゆず写真） | `03｜11月のひと月、村人総出で摘みきる`＋`SeasonStrip`（1〜3月 / 4〜5月 / 6〜10月 / 11月） | 秋の渓谷のワイド写真で季節を伝え、本文の途中で雨露のゆず写真を差し込む（キャプションは「雨露をまとったゆずの果実」とし、馬路村の畑と誤認させない）。季節帯はスマホ縦タイムライン・PC4列。 |
| 6 | **第4章：有機の道** | `--story-bg-tint`（淡い若葉） | `06-yuzu-sunlight-leaves.jpg`（木漏れ日のゆず・CC BY 2.0 ※一般のゆず写真） | `04｜「お客さんが喜ぶ農業へ」と選んだ有機の道`＋組合員の引用 `StoryQuote` | 引用のあとに 81%（全国1位）の事実を静かに置く。写真はスマホで余白ありの1枚、PCで文章横の非対称配置も可。 |
| 7 | **第5章：この村から届く一本** | `--story-bg`（漆喰白） | 既存のドリンク商品写真（`DrinkShowcase`） | `05｜この村から届く一本` | 既存の `DrinkShowcase` を再利用。**「ゆずサイダー馬路村」には「無添加」「自然」と書かない**。 |
| 8 | **出典・写真クレジット・ほかのつくり手** | `--story-bg`＋薄い区切り線 | なし | 取材出典5件＋写真クレジット6件（撮影者・ライセンス・Wikimedia Commons リンク・CC BY-SA 改変条件）＋ほか4社のリンク | 末尾で静かに収める。 |

---

## 4. 実装・品質上の制約（必ず守る）

1. **既存チェックスクリプトをすべて通す**: `npm run build` には `check-sitemaps`, `check-llms`, `check-html-size`（1ページ 1.5MB 未満）, `check-meta`, `check-canonical`, `check-internal-links`, `check-jsonld` 等が含まれる。ビルド全体が exit 0 になること。
2. **スマホ初期表示を隠さない**: `motion.css` の方針どおり、`max-width: 767px` で `[data-intro]` や `[data-reveal]` が非表示のまま残らないようにする。
3. **他の4つのつくり手ページを壊さない**: `ehime-inryo`, `kimino`, `aoren`, `ringo-work` は今回のストーリーデータがない場合でも従来の表示（またはフォールバック）でビルド・表示が崩れないようにする。
4. **禁止表現・ルール**: 「飲まない人」「酒の代わり」、繰り返しの「ノンアルです」を入れない。アフィリエイト表記はフッターと `/about/` のみ。push は `umisora/` 配下のみ、PR はマージしない（オーナー確認待ち）。
5. **スクショ検証**: 実装後、390px（上から2〜3枚に分割＋全体）と 1280px でプレビューを撮影し、文字のコントラスト・写真の切れ・余白・クレジット表記を目視確認する。
