import type { ImageMetadata } from "astro";

export type ContentImage = {
  src: ImageMetadata;
  alt: string;
};

export type ArticleTag = {
  id: string;
  label: string;
};

export type TagSummary = {
  id: string;
  label: string;
  count: number;
};

export type ArticleSummary = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  leadingImage: ContentImage | null;
  tags: ArticleTag[];
};

export type ArticleDetail = ArticleSummary & {
  body: string;
};

export type Scribble = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
};
