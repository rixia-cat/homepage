import "server-only";
import { cache } from "react";
import type { ContentRepository } from "@/content/repository";
import { createContentfulRepository } from "./contentful/repository";
import { memoryArticles, memoryScribbles } from "./testing/fixtures";
import { createMemoryRepository } from "./testing/memory-repository";

const getRepository = cache(() => {
  if (process.env.NODE_ENV !== "production" && process.env.CONTENT_REPOSITORY === "memory") {
    return createMemoryRepository({ articles: memoryArticles, scribbles: memoryScribbles });
  }
  return createContentfulRepository();
});

export const contentRepository: ContentRepository = {
  listArticles: cache(() => getRepository().listArticles()),
  getArticleBySlug: cache((slug: string) => getRepository().getArticleBySlug(slug)),
  listTags: cache(() => getRepository().listTags()),
  listArticlesByTag: cache((tagId: string) => getRepository().listArticlesByTag(tagId)),
  listScribbles: cache(() => getRepository().listScribbles()),
};
