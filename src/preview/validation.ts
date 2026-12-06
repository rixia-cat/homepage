import { z } from "astro/zod";
import type { Scribble } from "@/content/model";
import { tagIdFromLabel } from "@/content/tags";
import type { ArticleViewData } from "@/features/article/components/ArticleDetailView.astro";

const optionalDateTime = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.coerce.date().optional()
);

const blogPreviewSchema = z.object({
  title: z.string().min(1),
  description: z.string(),
  slug: z.string().min(1),
  publishedAt: z.coerce.date(),
  updatedAt: optionalDateTime,
  tags: z.array(z.string()).default([]),
  leadingImage: z.string().optional(),
  leadingImageAlt: z.string().optional(),
  draft: z.boolean().default(false),
});

const scribblePreviewSchema = z.object({
  title: z.string().min(1),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

function formatZodIssues(issues: z.core.$ZodIssue[]): string[] {
  return issues.map((issue) => {
    const path = issue.path.length > 0 ? issue.path.join(".") : "frontmatter";
    return `frontmatter.${path}: ${issue.message}`;
  });
}

function coerceValidDate(value: unknown, fallback: Date): Date {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
  if (typeof value === "string" || typeof value === "number") {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return fallback;
}

export function normalizeBlogFrontmatter(
  frontmatter: Record<string, unknown>,
  slugOrId: string,
  body: string
): { article: ArticleViewData; warnings: string[] } {
  const parsed = blogPreviewSchema.safeParse(frontmatter);
  const warnings = parsed.success ? [] : formatZodIssues(parsed.error.issues);

  const fallbackDate = new Date();
  const data = parsed.success ? parsed.data : null;

  const title =
    data?.title ??
    (typeof frontmatter.title === "string" && frontmatter.title.trim().length > 0
      ? frontmatter.title
      : slugOrId || "(無題)");
  const description = data?.description ?? (typeof frontmatter.description === "string" ? frontmatter.description : "");
  const slug =
    data?.slug ??
    (typeof frontmatter.slug === "string" && frontmatter.slug.trim().length > 0
      ? frontmatter.slug
      : slugOrId || "preview");
  const publishedAt = data?.publishedAt ?? coerceValidDate(frontmatter.publishedAt, fallbackDate);
  const updatedAt = data?.updatedAt ?? coerceValidDate(frontmatter.updatedAt, publishedAt);

  const rawTags =
    data?.tags ??
    (Array.isArray(frontmatter.tags)
      ? frontmatter.tags.filter((tag): tag is string => typeof tag === "string" && tag.trim().length > 0)
      : []);
  const tags = rawTags.map((label) => ({ id: tagIdFromLabel(label), label }));

  const leadingImagePath =
    data?.leadingImage ??
    (typeof frontmatter.leadingImage === "string" && frontmatter.leadingImage.trim().length > 0
      ? frontmatter.leadingImage
      : undefined);
  const leadingImageAlt =
    data?.leadingImageAlt ?? (typeof frontmatter.leadingImageAlt === "string" ? frontmatter.leadingImageAlt : "");

  return {
    article: {
      slug,
      title,
      description,
      publishedAt: publishedAt.toISOString(),
      updatedAt: updatedAt.toISOString(),
      leadingImage: leadingImagePath ? { src: leadingImagePath, alt: leadingImageAlt } : null,
      tags,
      body,
    },
    warnings,
  };
}

export function normalizeScribbleFrontmatter(
  frontmatter: Record<string, unknown>,
  slugOrId: string,
  body: string
): { scribble: Scribble; warnings: string[] } {
  const parsed = scribblePreviewSchema.safeParse(frontmatter);
  const warnings = parsed.success ? [] : formatZodIssues(parsed.error.issues);

  const fallbackDate = new Date();
  const data = parsed.success ? parsed.data : null;

  const title =
    data?.title ??
    (typeof frontmatter.title === "string" && frontmatter.title.trim().length > 0
      ? frontmatter.title
      : slugOrId || "(無題)");
  const createdAt = data?.createdAt ?? coerceValidDate(frontmatter.createdAt, fallbackDate);
  const updatedAt = data?.updatedAt ?? coerceValidDate(frontmatter.updatedAt, createdAt);

  return {
    scribble: {
      id: slugOrId || "preview",
      title,
      body,
      createdAt: createdAt.toISOString(),
      updatedAt: updatedAt.toISOString(),
    },
    warnings,
  };
}
