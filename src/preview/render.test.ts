import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { renderPreview } from "./render";

function collectFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) {
      results.push(...collectFiles(fullPath));
    } else {
      results.push(fullPath);
    }
  }
  return results;
}

describe("renderPreview", () => {
  it("renders a blog article using production layout and markdown pipeline", async () => {
    const response = await renderPreview({
      version: 1,
      collection: "blog",
      slugOrId: "sample-post",
      frontmatter: {
        title: "サンプル記事タイトル",
        description: "記事の説明文です。",
        slug: "sample-post",
        publishedAt: "2026-01-15T09:00:00+09:00",
        updatedAt: "2026-01-16T12:00:00+09:00",
        tags: ["開発", "Astro"],
        leadingImage: "./img/hero.png",
        leadingImageAlt: "ヒーロー画像",
        draft: false,
      },
      body: [
        "# 大見出し",
        "",
        "## セクション1",
        "",
        "外部リンクは [Example](https://example.com) です。",
        "",
        "![図解](./img/diagram.png)",
        "",
        "```ts",
        "const answer = 42;",
        "```",
        "",
        "| col1 | col2 |",
        "| --- | --- |",
        "| a | b |",
      ].join("\n"),
      assetBaseUrl: "http://localhost:4321/api/assets/blog/sample-post/",
    });

    expect(response.version).toBe(1);
    expect(response.warnings).toEqual([]);
    expect(response.bodyClass).toContain("min-h-screen");

    // Stylesheet & design tokens are included in headHtml
    expect(response.headHtml).toContain("<style");
    expect(response.headHtml).toContain("--color-background");
    expect(response.headHtml).toContain(".article-body");

    // Blog metadata & layout
    expect(response.bodyHtml).toContain("サンプル記事タイトル");
    expect(response.bodyHtml).toContain("記事の説明文です。");
    expect(response.bodyHtml).toContain('href="/tags/development"');
    expect(response.bodyHtml).toContain('src="./img/hero.png"');
    expect(response.bodyHtml).toContain('alt="ヒーロー画像"');

    // rehypeArticle transformations
    expect(response.bodyHtml).toContain('<h2 id="大見出し"');
    expect(response.bodyHtml).toContain('<figure class="article-figure"><img src="./img/diagram.png"');
    expect(response.bodyHtml).toContain('target="_blank"');
    expect(response.bodyHtml).toContain('class="code-block"');
    expect(response.bodyHtml).toContain('class="code-block__header"');
    expect(response.bodyHtml).toContain("one-dark-pro");
    expect(response.bodyHtml).toContain('<div class="table-scroll">');
  });

  it("renders content only, without site header/footer (broken logo and never-hydrating theme menu)", async () => {
    for (const collection of ["blog", "scribble", "other"]) {
      const response = await renderPreview({
        version: 1,
        collection,
        slugOrId: "x",
        frontmatter: { title: "タイトル" },
        body: "本文",
      });
      expect(response.bodyHtml).not.toContain("z-header");
      expect(response.bodyHtml).not.toContain("メインナビゲーション");
      expect(response.bodyHtml).not.toContain("ThemeMenu");
      expect(response.bodyHtml).not.toContain("SiteDrawer");
      expect(response.bodyHtml).not.toContain("<footer");
    }
  });

  it("renders a scribble note with card and full-note preview", async () => {
    const longBody = "あ".repeat(160);
    const response = await renderPreview({
      version: 1,
      collection: "scribble",
      slugOrId: "note-1",
      frontmatter: {
        title: "メモのタイトル",
        createdAt: "2026-02-01T10:00:00Z",
        updatedAt: "2026-02-01T11:30:00Z",
      },
      body: longBody,
    });

    expect(response.version).toBe(1);
    expect(response.warnings).toEqual([]);
    expect(response.headHtml).toContain("<style");
    expect(response.headHtml).toContain("Zen Kurenaido");
    expect(response.bodyHtml).toContain("メモのタイトル");
    expect(response.bodyHtml).toContain("全文を読む");
    expect(response.bodyHtml).toContain(longBody);
  });

  it("returns validation warnings and still renders fallback HTML for incomplete blog frontmatter", async () => {
    const response = await renderPreview({
      version: 1,
      collection: "blog",
      slugOrId: "draft-slug",
      frontmatter: {
        title: "",
        publishedAt: "not-a-date",
      },
      body: "本文テスト",
    });

    expect(response.version).toBe(1);
    expect(response.warnings?.length).toBeGreaterThan(0);
    expect(response.warnings?.some((warning) => warning.includes("frontmatter.title"))).toBe(true);
    expect(response.warnings?.some((warning) => warning.includes("frontmatter.publishedAt"))).toBe(true);
    expect(response.bodyHtml).toContain("draft-slug");
    expect(response.bodyHtml).toContain("本文テスト");
  });

  it("returns validation warnings for invalid scribble frontmatter", async () => {
    const response = await renderPreview({
      version: 1,
      collection: "scribble",
      slugOrId: "scribble-fallback",
      frontmatter: {
        createdAt: "invalid",
      },
      body: "雑記本文",
    });

    expect(response.version).toBe(1);
    expect(response.warnings?.length).toBeGreaterThan(0);
    expect(response.warnings?.some((warning) => warning.includes("frontmatter.title"))).toBe(true);
    expect(response.bodyHtml).toContain("scribble-fallback");
    expect(response.bodyHtml).toContain("雑記本文");
  });

  it("falls back to generic markdown preview with warning for unknown collection", async () => {
    const response = await renderPreview({
      version: 1,
      collection: "unknown-collection",
      slugOrId: "item-1",
      frontmatter: {
        title: "未知コレクション",
      },
      body: "## 見出し\n\nテスト本文",
    });

    expect(response.version).toBe(1);
    expect(response.warnings).toEqual([
      'Unknown collection "unknown-collection"; rendered with generic markdown preview.',
    ]);
    expect(response.bodyHtml).toContain("未知コレクション");
    expect(response.bodyHtml).toContain("テスト本文");
  });

  it("is not imported or exposed anywhere under src/pages/", () => {
    const pagesDir = resolve(process.cwd(), "src/pages");
    const pageFiles = collectFiles(pagesDir);

    for (const filePath of pageFiles) {
      const content = readFileSync(filePath, "utf8");
      expect(content).not.toMatch(/src\/preview|@\/preview|\.\.\/preview/);
    }
  });
});
