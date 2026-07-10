import type { ArticleDetail, ArticleSummary, Scribble, TagSummary } from "@/content/model";

export interface ContentRepository {
  listArticles(): Promise<ArticleSummary[]>;
  getArticleBySlug(slug: string): Promise<ArticleDetail | null>;
  listTags(): Promise<TagSummary[]>;
  listArticlesByTag(tagId: string): Promise<ArticleSummary[]>;
  listScribbles(): Promise<Scribble[]>;
}
