import { contentRepository } from "@/content";

export const revalidate = 3600; // 1 hour

export async function GET() {
  const scribbles = await contentRepository.listScribbles();
  
  const siteUrl = "https://rixia.dev";
  const feedUrl = `${siteUrl}/scribble/feed.xml`;

  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
      <title>Scribbles - rixia.dev</title>
      <link>${siteUrl}/scribble</link>
      <description>短いメモやつぶやき。</description>
      <atom:link href="${feedUrl}" rel="self" type="application/rss+xml"/>
      <language>ja</language>
      ${scribbles
        .map((scribble) => {
          // Scribble page typically lists multiple items, so we link to the scribble page maybe with an anchor if there is one.
          // In many setups, scribbles don't have individual pages. Let's just link to /scribble
          const itemUrl = `${siteUrl}/scribble#${scribble.id}`;
          return `
        <item>
          <title><![CDATA[${scribble.title}]]></title>
          <link>${itemUrl}</link>
          <guid isPermaLink="true">${itemUrl}</guid>
          <pubDate>${new Date(scribble.createdAt).toUTCString()}</pubDate>
          <description><![CDATA[${scribble.body}]]></description>
        </item>`;
        })
        .join("")}
    </channel>
  </rss>`;

  return new Response(rssFeed, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  });
}
