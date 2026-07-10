import "server-only";
import type { ContentfulClientApi } from "contentful";
import type { ContentRepository } from "@/content/repository";
import type { TypeBlogSkeleton } from "@/types/generated/contentful/TypeBlog";
import type { TypeScribbleSkeleton } from "@/types/generated/contentful/TypeScribble";
import { createContentfulClient } from "./client";
import {
  normalizeArticle,
  normalizeScribble,
  normalizeTags,
  sortArticles,
  sortScribbles,
  toArticleSummary,
} from "./normalize";

export function createContentfulRepository(
  client: ContentfulClientApi<undefined> = createContentfulClient()
): ContentRepository {
  async function fetchTagsById() {
    const tags = await client.getTags();
    return new Map(tags.items.map((tag) => [tag.sys.id, tag.name]));
  }

  async function fetchArticleDetails() {
    const [entries, tagsById] = await Promise.all([
      client.getEntries<TypeBlogSkeleton>({ content_type: "blog" }),
      fetchTagsById(),
    ]);
    return entries.items.map((entry) => normalizeArticle(entry, tagsById));
  }

  return {
    async listArticles() {
      return sortArticles((await fetchArticleDetails()).map(toArticleSummary));
    },
    async getArticleBySlug(slug) {
      const [entries, tagsById] = await Promise.all([
        client.getEntries<TypeBlogSkeleton>({ content_type: "blog", "fields.slug": slug, limit: 1 }),
        fetchTagsById(),
      ]);
      const entry = entries.items[0];
      return entry ? normalizeArticle(entry, tagsById) : null;
    },
    async listTags() {
      const [tags, articles] = await Promise.all([client.getTags(), this.listArticles()]);
      return normalizeTags(tags.items, articles);
    },
    async listArticlesByTag(tagId) {
      return (await this.listArticles()).filter((article) => article.tags.some((tag) => tag.id === tagId));
    },
    async listScribbles() {
      const entries = await client.getEntries<TypeScribbleSkeleton>({ content_type: "scribble" });
      return sortScribbles(entries.items.map(normalizeScribble));
    },
  };
}
