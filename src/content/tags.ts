export const TAG_SLUG_OVERRIDES: Record<string, string> = {
  "哲学？": "philosophic",
  レビュー: "review",
  おためし: "try",
  開発: "development",
  雑記: "miscellaneous",
};

export function tagSlug(label: string): string {
  return label
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/[!”#$%&'()*+,./:;<=>?@[\\\]^`{|}~]/g, "")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function tagIdFromLabel(label: string): string {
  return TAG_SLUG_OVERRIDES[label] ?? tagSlug(label);
}
