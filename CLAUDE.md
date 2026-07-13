# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 概要

rixia.dev — Next.js 16 (App Router) + React 19 + Tailwind CSS 4 で構築された個人サイト・ブログ。コンテンツは Contentful から取得する。Node.js 24.x。

## コマンド

```bash
npm run dev          # 開発サーバー（Contentful 認証情報が .env.local に必要）
npm run dev:mock     # インメモリのモックデータで開発サーバー起動（Contentful 不要）
npm run build        # 本番ビルド
npm run typecheck    # tsc --noEmit
npm run check        # Biome lint + format チェック
npm run check:write  # Biome 自動修正
npm run test         # Vitest（ユニットテスト、e2e/ は除外）
npx vitest run src/features/article/toc/headings.test.ts  # 単一テスト実行
npm run test:e2e     # Playwright（mobile / desktop の 2 プロジェクト。CONTENT_REPOSITORY=memory で port 3101 に dev サーバーを自動起動）
npm run codegen      # Contentful の型を src/types/generated/ に生成（.env.local の管理トークンが必要）
```

Lint / format は Biome（`biome.json`）。ESLint は使わない。`src/types/generated/` は自動生成なので手で編集しない（Biome の対象外）。

## アーキテクチャ

### コンテンツ層（最重要の境界）

ページは Contentful に直接アクセスせず、必ず `src/content/` のリポジトリ抽象を経由する:

- `src/content/repository.ts` — `ContentRepository` インターフェース（listArticles / getArticleBySlug / listTags / listArticlesByTag / listScribbles）
- `src/content/model.ts` — ドメインモデル（`ArticleSummary` / `ArticleDetail` / `Scribble` / `TagSummary`）。Contentful の生の型はここより外に漏らさない
- `src/content/index.ts` — エントリポイント。`server-only` + React `cache()` でラップした `contentRepository` をエクスポート。環境変数 `CONTENT_REPOSITORY=memory` のときは `src/content/testing/` のインメモリ実装＋フィクスチャに切り替わる（dev:mock と e2e はこれを利用）
- `src/content/contentful/` — 本番実装（client / normalize / repository）

### ディレクトリ構成

- `src/app/` — App Router のルート（blog / scribble / tags / about）。RSS は `*/feed.xml/route.ts`
- `src/features/` — ドメイン別 UI（article / profile / scribble）。記事の Markdown 描画は `features/article/markdown/`（next-mdx-remote + shiki）
- `src/components/` — 汎用 UI（header / footer / button など。Radix UI ベース）
- テストは対象コードと同じ場所に `*.test.ts` を置く

### デザイン・スタイリング

- セマンティックなカラートークンを `src/app/globals.css` に定義し、Tailwind 4 の `@theme inline` で公開。コンポーネントでは Hex 値を書かず `bg-background` / `bg-surface` / `text-foreground` などのユーティリティを使う
- ダークテーマは `next-themes` の class 方式（`:root` がライト、`.dark` がオーバーライド）
- 仕様の正は `docs/next16-ui-refresh/`（DESIGN_TOKENS.md にトークン値と UI 仕様、ADR あり）。視覚的な変更をする前に参照すること

### 環境変数

`.env.example` 参照。Contentful 用に `CONTENTFUL_SPACE_ID` / `CONTENTFUL_DELIVERY_TOKEN`（プレビュー時は `CONTENTFUL_PREVIEW_TOKEN` + `CONTENTFUL_IS_PREVMODE=true`）、codegen 用に `CONTENTFUL_MANAGEMENT_API_ACCESS_TOKEN` が必要。

## 作業上のルール（docs/next16-ui-refresh/README.md より）

- 明示的な許可なしに commit / push / deploy / Contentful の変更を行わない
- 検証が失敗したら黙って飛ばさず、コードの不具合か Contentful 認証情報の不足かを記録する
- 視覚判断が仕様にない場合は、DESIGN_TOKENS.md を満たす範囲で現行サイトから最も変化が小さい案を選ぶ
