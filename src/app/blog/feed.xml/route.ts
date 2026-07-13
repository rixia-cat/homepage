import { contentRepository } from "@/content";

export const revalidate = 3600; // 1 hour

export async function GET() {
  const articles = await contentRepository.listArticles();
  
  const siteUrl = "https://rixia.dev";
  const feedUrl = `${siteUrl}/blog/feed.xml`;

  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
      <title>Blog - rixia.dev</title>
      <link>${siteUrl}/blog</link>
      <description>技術のことと、日々の小さな記録。</description>
      <atom:link href="${feedUrl}" rel="self" type="application/rss+xml"/>
      <language>ja</language>
      ${articles
        .map((article) => {
          const articleUrl = `${siteUrl}/blog/${article.slug}`;
          return `
        <item>
          <title><![CDATA[${article.title}]]></title>
          <link>${articleUrl}</link>
          <guid isPermaLink="true">${articleUrl}</guid>
          <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>
          <description><![CDATA[${article.description}]]></description>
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
