import { describe, expect, it } from "vitest";
import { toArticleHeadings } from "./headings";

describe("toArticleHeadings", () => {
  it("keeps only h2 and h3 headings", () => {
    const headings = toArticleHeadings([
      { depth: 1, slug: "title", text: "タイトル" },
      { depth: 2, slug: "section", text: "セクション" },
      { depth: 3, slug: "subsection", text: "サブセクション" },
      { depth: 4, slug: "detail", text: "詳細" },
    ]);

    expect(headings).toEqual([
      { id: "section", label: "セクション", level: 2 },
      { id: "subsection", label: "サブセクション", level: 3 },
    ]);
  });

  it("returns an empty list when no heading matches", () => {
    expect(toArticleHeadings([])).toEqual([]);
  });
});
