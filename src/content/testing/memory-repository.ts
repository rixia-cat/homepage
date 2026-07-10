import type { ArticleDetail, ArticleSummary, Scribble, TagSummary } from "@/content/model";
import type { ContentRepository } from "@/content/repository";

type MemoryContent = {
  articles?: ArticleDetail[];
  scribbles?: Scribble[];
};

export function createMemoryRepository({ articles = [], scribbles = [] }: MemoryContent = {}): ContentRepository {
  const orderedArticles = [...articles].sort((left, right) => right.publishedAt.localeCompare(left.publishedAt));
  const orderedScribbles = [...scribbles].sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));
  const summaries = orderedArticles.map(({ body: _body, ...summary }) => summary satisfies ArticleSummary);

  return {
    async listArticles() {
      return summaries;
    },
    async getArticleBySlug(slug) {
      return orderedArticles.find((article) => article.slug === slug) ?? null;
    },
    async listTags() {
      const tags = new Map<string, TagSummary>();
      for (const article of summaries) {
        for (const tag of article.tags) {
          const summary = tags.get(tag.id) ?? { ...tag, count: 0 };
          summary.count += 1;
          tags.set(tag.id, summary);
        }
      }
      return [...tags.values()].sort(
        (left, right) => right.count - left.count || left.label.localeCompare(right.label)
      );
    },
    async listArticlesByTag(tagId) {
      return summaries.filter((article) => article.tags.some((tag) => tag.id === tagId));
    },
    async listScribbles() {
      return orderedScribbles;
    },
  };
}
