import type { APIRoute } from "astro";
import { listArticles, listScribbles } from "@/content/repository";

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site ?? new URL("https://rixia.dev");
  const [articles, scribbles] = await Promise.all([listArticles(), listScribbles()]);

  const articleLines = articles.map((article) => {
    const url = new URL(`/blog/${article.slug}/`, baseUrl).href;
    const summary = article.description ? `: ${article.description}` : "";
    return `- [${article.title}](${url})${summary}`;
  });

  const scribbleLines = scribbles.slice(0, 10).map((scribble) => {
    const url = new URL(`/scribble/#${scribble.id}`, baseUrl).href;
    return `- [${scribble.title}](${url})`;
  });

  const sections = [
    "# rixia.dev",
    "",
    "> Software engineer portfolio, technical blog, and short notes (scribbles) by rixia.",
    "",
    "- Note: Content is provided for search, citation, and reading assistance. AI model training is disallowed via `/robots.txt`.",
    "",
    "## Main Pages",
    "",
    `- [Home](${new URL("/", baseUrl).href})`,
    `- [About](${new URL("/about/", baseUrl).href})`,
    `- [Blog](${new URL("/blog/", baseUrl).href})`,
    `- [Tags](${new URL("/tags/", baseUrl).href})`,
    `- [Scribble](${new URL("/scribble/", baseUrl).href})`,
    "",
    "## Feeds & Sitemap",
    "",
    `- [Blog RSS](${new URL("/blog/feed.xml", baseUrl).href})`,
    `- [Scribble RSS](${new URL("/scribble/feed.xml", baseUrl).href})`,
    `- [Sitemap](${new URL("/sitemap-index.xml", baseUrl).href})`,
    "",
    "## Blog Articles",
    "",
    ...(articleLines.length > 0 ? articleLines : ["- (No articles yet)"]),
    "",
    "## Recent Scribbles",
    "",
    ...(scribbleLines.length > 0 ? scribbleLines : ["- (No scribbles yet)"]),
    "",
  ];

  return new Response(sections.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
