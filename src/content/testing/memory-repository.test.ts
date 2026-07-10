import { describe, expect, it } from "vitest";
import { createMemoryRepository } from "./memory-repository";

const article = {
  title: "記事",
  description: "説明",
  body: "本文",
  updatedAt: "2026-07-11T00:00:00.000Z",
  leadingImage: null,
  tags: [{ id: "frontend", label: "Frontend" }],
};

describe("createMemoryRepository", () => {
  it("keeps fixtures deterministic and returns article summaries without bodies", async () => {
    const repository = createMemoryRepository({
      articles: [
        { ...article, slug: "older", publishedAt: "2026-01-01T00:00:00.000Z" },
        { ...article, slug: "newer", publishedAt: "2026-02-01T00:00:00.000Z" },
      ],
    });

    await expect(repository.listArticles()).resolves.toMatchObject([{ slug: "newer" }, { slug: "older" }]);
    await expect(repository.getArticleBySlug("newer")).resolves.toMatchObject({ body: "本文" });
    await expect(repository.listTags()).resolves.toEqual([{ id: "frontend", label: "Frontend", count: 2 }]);
  });
});
