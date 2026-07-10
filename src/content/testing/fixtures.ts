import type { ArticleDetail, Scribble } from "@/content/model";

export const memoryArticles: ArticleDetail[] = [
  {
    slug: "welcome-to-rixia-dev",
    title: "rixia.devへようこそ",
    description: "ローカルでUIと閲覧体験を確認するためのサンプル記事です。",
    body: "## 見出し\n\nこれはローカル確認用の記事です。\n\n### 小見出し\n\n`code` も確認できます。",
    publishedAt: "2026-07-01T00:00:00.000Z",
    updatedAt: "2026-07-05T00:00:00.000Z",
    leadingImage: null,
    tags: [{ id: "local-preview", label: "Local preview" }],
  },
];

export const memoryScribbles: Scribble[] = [
  {
    id: "local-scribble",
    title: "ローカルプレビュー",
    body: "Contentfulの認証情報なしでも、レイアウトとテーマを確認できます。",
    createdAt: "2026-07-01T00:00:00.000Z",
    updatedAt: "2026-07-05T00:00:00.000Z",
  },
];
