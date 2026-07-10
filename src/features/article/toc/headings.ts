export type ArticleHeading = { id: string; label: string; level: 2 | 3 };

function slugify(value: string) {
  return value
    .toLocaleLowerCase()
    .trim()
    .replace(/[\s]+/g, "-")
    .replace(/[!”#$%&'()*+,./:;<=>?@[\\\]^`{|}~]/g, "");
}

export function extractArticleHeadings(markdown: string): ArticleHeading[] {
  const occurrences = new Map<string, number>();
  return markdown.split("\n").flatMap((line) => {
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) return [];
    const level = match[1].length as 2 | 3;
    const label = match[2].replace(/[`*_]/g, "");
    const baseId = slugify(label) || "section";
    const occurrence = occurrences.get(baseId) ?? 0;
    occurrences.set(baseId, occurrence + 1);
    return [{ id: occurrence === 0 ? baseId : `${baseId}-${occurrence}`, label, level }];
  });
}
