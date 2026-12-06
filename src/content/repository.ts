import { type CollectionEntry, getCollection, render } from "astro:content";
import type { ArticleDetail, ArticleSummary, Scribble, TagSummary } from "./model";
import { tagIdFromLabel } from "./tags";

const includeDrafts = import.meta.env.DEV || process.env.INCLUDE_DRAFTS === "true";

type BlogEntry = CollectionEntry<"blog">;
type ScribbleEntry = CollectionEntry<"scribble">;

export type ArticleRenderContext = {
  article: ArticleDetail;
  headings: { depth: number; slug: string; text: string }[];
  Content: Awaited<ReturnType<typeof render>>["Content"];
};

function isVisible(entry: BlogEntry) {
  return includeDrafts || entry.data.draft !== true;
}

function toArticleSummary(entry: BlogEntry): ArticleSummary {
  const { data } = entry;
  return {
    slug: data.slug,
    title: data.title,
    description: data.description,
    publishedAt: data.publishedAt.toISOString(),
    updatedAt: (data.updatedAt ?? data.publishedAt).toISOString(),
    leadingImage: data.leadingImage ? { src: data.leadingImage, alt: data.leadingImageAlt ?? "" } : null,
    tags: data.tags.map((label) => ({ id: tagIdFromLabel(label), label })),
  };
}

function toArticleDetail(entry: BlogEntry): ArticleDetail {
  return { ...toArticleSummary(entry), body: entry.body ?? "" };
}

function toScribble(entry: ScribbleEntry): Scribble {
  return {
    id: entry.id,
    title: entry.data.title,
    body: entry.body ?? "",
    createdAt: entry.data.createdAt.toISOString(),
    updatedAt: entry.data.updatedAt.toISOString(),
  };
}

async function findArticleEntry(slug: string): Promise<BlogEntry | null> {
  const entries = await getCollection("blog", (entry) => isVisible(entry) && entry.data.slug === slug);
  return entries[0] ?? null;
}

export async function listArticles(): Promise<ArticleSummary[]> {
  const entries = await getCollection("blog", isVisible);
  return entries.map(toArticleSummary).sort((left, right) => right.publishedAt.localeCompare(left.publishedAt));
}

export async function getArticleBySlug(slug: string): Promise<ArticleDetail | null> {
  const entry = await findArticleEntry(slug);
  return entry ? toArticleDetail(entry) : null;
}

export async function getArticleRenderContext(slug: string): Promise<ArticleRenderContext | null> {
  const entry = await findArticleEntry(slug);
  if (!entry) return null;

  const { Content, headings } = await render(entry);
  return { article: toArticleDetail(entry), headings, Content };
}

export async function listTags(): Promise<TagSummary[]> {
  const articles = await listArticles();
  const tags = new Map<string, TagSummary>();

  for (const article of articles) {
    for (const tag of article.tags) {
      const existing = tags.get(tag.id);
      if (existing) {
        existing.count += 1;
      } else {
        tags.set(tag.id, { id: tag.id, label: tag.label, count: 1 });
      }
    }
  }

  return [...tags.values()].sort((left, right) => right.count - left.count || left.label.localeCompare(right.label));
}

export async function listArticlesByTag(tagId: string): Promise<ArticleSummary[]> {
  const articles = await listArticles();
  return articles.filter((article) => article.tags.some((tag) => tag.id === tagId));
}

export async function listScribbles(): Promise<Scribble[]> {
  const entries = await getCollection("scribble");
  return entries.map(toScribble).sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));
}
