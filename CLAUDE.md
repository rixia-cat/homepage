# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 概要

rixia.dev — Astro + React 19 アイランド + Tailwind CSS 4 で構築された個人サイト・ブログ。コンテンツはリポジトリ内の Markdown（Astro Content Collections）で管理し、ビルドは完全に静的。Node.js 24.x。

## コマンド

```bash
bun run dev          # 開発サーバー（コンテンツがローカルなので認証情報は不要）
bun run build        # 本番ビルド（dist/ へ静的出力）
bun run preview      # ビルド成果物のプレビュー
bun run typecheck    # astro check
bun run check        # Biome lint + format チェック
bun run check:write  # Biome 自動修正
bun run test             # Vitest（ユニットテスト、e2e/ は除外）
bunx vitest run src/features/article/toc/headings.test.ts  # 単一テスト実行
bun run test:e2e     # Playwright（mobile / desktop。astro dev を port 3101 で自動起動）
bun run migrate:contentful  # 旧Contentfulからの移行（.env.local が必要。通常は実行しない）
```

Lint / format は Biome（`biome.json`）。ESLint は使わない。`.astro` ファイルは Biome の対象外（`!**/*.astro`）。

## アーキテクチャ

### コンテンツ層（最重要の境界）

ページは Markdown や `getCollection()` を直接触らず、必ず `src/content/` のリポジトリ抽象を経由する:

- `src/content.config.ts` — コレクション定義（`blog` / `scribble`）とスキーマ（Zod）
- `src/content/model.ts` — ドメインモデル（`ArticleSummary` / `ArticleDetail` / `Scribble` / `TagSummary` / `ContentImage`）
- `src/content/repository.ts` — `getCollection()` / `render()` 上の薄い実装（listArticles / getArticleBySlug / getArticleRenderContext / listTags / listArticlesByTag / listScribbles）
- `src/content/tags.ts` — タグの表示ラベル → URL slug 変換。`TAG_SLUG_OVERRIDES` で旧ContentfulのタグIDを維持する
- `src/content/blog/<slug>/index.md` / `src/content/scribble/*.md` — コンテンツ本体

日付は ISO 文字列としてモデルへ渡し、表示整形は `src/util/dayjs.ts` で行う。記事は publishedAt 降順、Scribble は updatedAt 降順にリポジトリで並べる。`draft: true` の記事は本番ビルドから除外され、`astro dev` 中または `INCLUDE_DRAFTS=true` のときだけ含まれる。未公開の下書きは `.gitignore` 対象の `src/content/blog/_drafts/<slug>/` に置くこともでき、公開時に `src/content/blog/<slug>/` へ移動する。

### ディレクトリ構成

- `src/pages/` — ルーティング（`blog/[slug].astro`、`tags/[tag].astro`、`*/feed.xml.ts`、`robots.txt.ts`）
- `src/layouts/BaseLayout.astro` — `<head>`（title テンプレート / canonical / OGP / RSS alternates / Fonts / テーマ初期化スクリプト）と Header / Footer
- `src/components/` — 汎用 UI。静的なものは `.astro`、操作が必要なものだけ `.tsx` アイランド（ThemeMenu / RssMenu / SiteDrawer / ScribbleFeed / ScribbleCardGrid / TocLinks / ReadingProgress）
- `src/features/` — ドメイン別 UI（article / profile / scribble）
- `src/lib/markdown/rehype-article.ts` — 記事本文の rehype プラグイン（h1→h2、画像 figure 化、テーブルのスクロールラップ、外部リンク、コードブロックのヘッダー）
- `src/scripts/code-copy.ts` — コードブロックのコピー挙動
- `src/styles/globals.css` — デザイントークン（`@theme inline`）と本文・コードブロックのスタイル
- テストは対象コードと同じ場所に `*.test.ts` を置く

### アイランド方針

React は操作が必要な箇所だけ。`client:load`（Header の操作系）、`client:visible`（Scribble 一覧）、`client:idle`（目次・読書進捗）を使い分ける。それ以外は `.astro` の静的 HTML で、Phosphor アイコンは `@phosphor-icons/react/dist/ssr` をサーバーレンダリングして使う（アイコンコンポーネントへは `className` を渡す。`class` は型エラーになる）。

### クライアント遷移（View Transitions）

- `BaseLayout.astro` の `<ClientRouter />` でページ遷移をクライアント側で行う。`<html transition:animate="none">` により内容は瞬時に切り替え、ヘッダー下線のアニメーションだけを維持する（旧Next版と同じ体感）
- ヘッダーは `<header transition:persist>` で永続化する。**永続化された DOM は新しいページの属性に更新されない**ため、ナビの現在地（`aria-current`）は BaseLayout の inline script が `data-nav-link` を走査して `astro:page-load` で同期する
- ページ内で一度だけ実行されるスクリプト（`src/scripts/code-copy.ts` 等）は `astro:page-load` で再初期化する。テーマの適用は `astro:after-swap` で行う（`<html>` の class が新ページの属性で置き換わるため）
- アイランドでページ情報が必要なときは prop に頼らず `astro:page-load` を購読して URL から取得する（例: `SiteDrawer` の現在地）

### Markdown と画像

- Markdown は Astro の `unified()` プロセッサ（`@astrojs/markdown-remark`）。rehype プラグインは `rehypeHeadingIds` → `rehypeAutolinkHeadings` → `rehypeArticle` の順で適用する
- 見出し ID は Astro の `render().headings` が正。目次は `toArticleHeadings()` で h2/h3 に絞る
- シンタックスハイライトは Shiki（`one-dark-pro`）。Astro 内蔵のため `shiki` は直接依存しない
- 画像は記事ごとの `src/content/blog/<slug>/img/` に置き、記事からは `./img/<file>` の相対パスで参照する（`astro:assets` がビルド時に最適化）。SVG / GIF は最適化せず素の `<img>` で表示する

### デザイン・スタイリング

- セマンティックなカラートークンを `src/styles/globals.css` に定義し、Tailwind 4 の `@theme inline` で公開。コンポーネントでは Hex 値を書かず `bg-background` / `bg-surface` / `text-foreground` などのユーティリティを使う
- ダークテーマは class 方式（`:root` がライト、`.dark` がオーバーライド）。初期化は `BaseLayout.astro` の inline script、切替 UI は `ThemeMenu.tsx`（localStorage の `theme` キーを next-themes と互換の値で保存）
- フォントは Astro Fonts API（`astro.config.mjs` の `fonts` と `<Font />`）。`--font-m-plus-2` / `--font-nunito` / `--font-urbanist` / `--font-zen-kurenaido` を `@theme` の `--font-*` に割り当てている
- 仕様の正は `docs/next16-ui-refresh/`（DESIGN_TOKENS.md にトークン値と UI 仕様、ADR あり）と `docs/astro-migration/`。視覚的な変更をする前に参照すること

## コンテンツ編集

- ブラウザから編集する場合は Pages CMS（`.pages.yml`）。GitHub App 経由でリポジトリへ直接コミットする
- 下書き: `draft: true`。PR を作って Vercel Preview（`INCLUDE_DRAFTS=true`）で確認し、マージで本番反映
- タグは frontmatter に表示ラベルで書き、URL は `tagSlug()` で生成する。既存タグの URL を変えないため `TAG_SLUG_OVERRIDES` を消さないこと

## 作業上のルール（docs/next16-ui-refresh/README.md より）

- 明示的な許可なしに commit / push / deploy / Contentful の変更を行わない
- Contentful は凍結アーカイブ。読み取り専用で、Entry / Asset / Tag / Environment を変更しない
- 検証が失敗したら黙って飛ばさず、コードの不具合か認証情報の不足かを記録する
- 視覚判断が仕様にない場合は、DESIGN_TOKENS.md を満たす範囲で現行サイトから最も変化が小さい案を選ぶ
