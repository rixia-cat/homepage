import { describe, expect, it } from "vitest";
import { extractArticleHeadings } from "./headings";

describe("extractArticleHeadings", () => {
  it("creates stable ids for Japanese and duplicate headings", () => {
    expect(extractArticleHeadings("# タイトル\n\n## はじめに\n\n### 詳細\n\n## はじめに")).toEqual([
      { id: "はじめに", label: "はじめに", level: 2 },
      { id: "詳細", label: "詳細", level: 3 },
      { id: "はじめに-1", label: "はじめに", level: 2 },
    ]);
  });
});
