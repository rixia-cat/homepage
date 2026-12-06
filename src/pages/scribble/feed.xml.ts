import type { APIRoute } from "astro";
import { listScribbles } from "@/content/repository";
import { buildRssFeed } from "@/lib/feed";

export const GET: APIRoute = async () => {
  const siteUrl = import.meta.env.SITE;
  const scribbles = await listScribbles();

  const body = buildRssFeed({
    title: "Scribbles - rixia.dev",
    link: `${siteUrl}/scribble`,
    description: "短いメモやつぶやき。",
    selfUrl: `${siteUrl}/scribble/feed.xml`,
    items: scribbles.map((scribble) => ({
      title: scribble.title,
      link: `${siteUrl}/scribble#${scribble.id}`,
      pubDate: scribble.createdAt,
      description: scribble.body,
    })),
  });

  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
