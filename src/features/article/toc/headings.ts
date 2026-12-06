export type ArticleHeading = { id: string; label: string; level: 2 | 3 };

export function toArticleHeadings(headings: { depth: number; slug: string; text: string }[]): ArticleHeading[] {
  return headings
    .filter((heading) => heading.depth === 2 || heading.depth === 3)
    .map((heading) => ({ id: heading.slug, label: heading.text, level: heading.depth as 2 | 3 }));
}
