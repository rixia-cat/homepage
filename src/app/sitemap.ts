import type { MetadataRoute } from "next";
import { contentRepository } from "@/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await contentRepository.listArticles();
  const tags = await contentRepository.listTags();
  const staticRoutes = ["", "/about", "/blog", "/scribble", "/tags"];

  return [
    ...staticRoutes.map((path) => ({ url: `https://rixia.dev${path}` })),
    ...articles.map((article) => ({ url: `https://rixia.dev/blog/${article.slug}`, lastModified: article.updatedAt })),
    ...tags.map((tag) => ({ url: `https://rixia.dev/tags/${tag.id}` })),
  ];
}
