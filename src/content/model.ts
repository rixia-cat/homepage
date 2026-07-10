export type ContentImage = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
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
  tags: Array<Pick<TagSummary, "id" | "label">>;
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
