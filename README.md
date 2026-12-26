# rixia.dev

Astro + React アイランド + Tailwind CSS 4 で構築した個人サイト・ブログ。記事とメモ（Scribble）はリポジトリ内の Markdown で管理する。

## セットアップ

```bash
bun install
bun run dev     # http://localhost:4321
```

コンテンツがローカルの Markdown なので、開発に外部サービスの認証情報は不要。

## コマンド

```bash
bun run dev          # 開発サーバー
bun run build        # 本番ビルド（dist/ へ静的出力）
bun run preview      # ビルド成果物のプレビュー
bun run typecheck    # astro check
bun run check        # Biome lint + format チェック
bun run check:write  # Biome 自動修正
bun run test             # Vitest（ユニットテスト）
bun run test:e2e     # Playwright（mobile / desktop、astro dev を自動起動）
bun run migrate:contentful  # 旧 Contentful からの一度きりの移行（.env.local が必要）
```

## コンテンツ

- 記事: `src/content/blog/<slug>/index.md`（frontmatter: title / description / slug / publishedAt / updatedAt / tags / leadingImage / leadingImageAlt / draft）
- メモ: `src/content/scribble/<id>.md`（frontmatter: title / createdAt / updatedAt）
- 画像: `src/content/blog/<slug>/img/`（記事からは `./img/<file>` の相対パスで参照。ビルド時に最適化される）
- 下書き: `draft: true` は本番ビルドから除外。`bun run dev` 中または `INCLUDE_DRAFTS=true` で含める（Vercel の Preview 用）。未公開の下書きは `.gitignore` 対象の `src/content/blog/_drafts/<slug>/` に置き、公開時に `src/content/blog/<slug>/` へ移動して運用できる
- 編集 UI は Pages CMS（`/.pages.yml` の設定で pagescms.org から利用）

## デプロイ

Vercel（静的出力）。`main` へのマージで本番反映、PR では Preview デプロイ（`INCLUDE_DRAFTS=true`）。ビルドに環境変数は不要。
