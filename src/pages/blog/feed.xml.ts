import type { APIRoute } from "astro";
import { listArticles } from "@/content/repository";
import { buildRssFeed } from "@/lib/feed";

export const GET: APIRoute = async () => {
  const siteUrl = import.meta.env.SITE;
  const articles = await listArticles();

  const body = buildRssFeed({
    title: "Blog - rixia.dev",
    link: `${siteUrl}/blog`,
    description: "技術のことと、日々の小さな記録。",
    selfUrl: `${siteUrl}/blog/feed.xml`,
    items: articles.map((article) => ({
      title: article.title,
      link: `${siteUrl}/blog/${article.slug}`,
      pubDate: article.publishedAt,
      description: article.description,
    })),
  });

  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
