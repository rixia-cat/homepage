import type { Entry, Tag } from "contentful";
import type { ArticleDetail, ArticleSummary, ContentImage, Scribble, TagSummary } from "@/content/model";
import type { TypeBlogSkeleton } from "@/types/generated/contentful/TypeBlog";
import type { TypeScribbleSkeleton } from "@/types/generated/contentful/TypeScribble";

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : null;
}

function asString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function asNumber(value: unknown) {
  return typeof value === "number" ? value : undefined;
}

function normalizeAssetUrl(url: string) {
  if (!url) return null;
  return url.startsWith("//") ? `https:${url}` : url;
}

export function normalizeImage(asset: unknown): ContentImage | null {
  const fields = asRecord(asRecord(asset)?.fields);
  const file = asRecord(fields?.file);
  const url = normalizeAssetUrl(asString(file?.url));
  if (!url) return null;

  const image = asRecord(asRecord(file?.details)?.image);
  return {
    url,
    alt: asString(fields?.description) || asString(fields?.title),
    width: asNumber(image?.width),
    height: asNumber(image?.height),
  };
}

function normalizedTags(tags: Array<{ sys: { id: string } }>, tagsById: Map<string, string>) {
  return tags.flatMap((tag) => {
    const label = tagsById.get(tag.sys.id);
    return label ? [{ id: tag.sys.id, label }] : [];
  });
}

export function normalizeArticle(entry: Entry<TypeBlogSkeleton>, tagsById: Map<string, string>): ArticleDetail {
  return {
    slug: asString(entry.fields.slug),
    title: asString(entry.fields.title),
    description: asString(entry.fields.description),
    body: asString(entry.fields.body),
    publishedAt: asString(entry.fields.publishedAt),
    updatedAt: entry.sys.updatedAt,
    leadingImage: normalizeImage(entry.fields.leadingImage),
    tags: normalizedTags(entry.metadata.tags, tagsById),
  };
}

export function toArticleSummary(article: ArticleDetail): ArticleSummary {
  const { body: _body, ...summary } = article;
  return summary;
}

export function normalizeScribble(entry: Entry<TypeScribbleSkeleton>): Scribble {
  return {
    id: asString(entry.sys.id),
    title: asString(entry.fields.title),
    body: asString(entry.fields.body),
    createdAt: entry.sys.createdAt,
    updatedAt: entry.sys.updatedAt,
  };
}

export function sortArticles(articles: ArticleSummary[]) {
  return [...articles].sort((left, right) => right.publishedAt.localeCompare(left.publishedAt));
}

export function sortScribbles(scribbles: Scribble[]) {
  return [...scribbles].sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));
}

export function normalizeTags(tags: Tag[], articles: ArticleSummary[]): TagSummary[] {
  return tags
    .map((tag) => ({
      id: tag.sys.id,
      label: tag.name,
      count: articles.filter((article) => article.tags.some((articleTag) => articleTag.id === tag.sys.id)).length,
    }))
    .sort((left, right) => right.count - left.count || left.label.localeCompare(right.label));
}
