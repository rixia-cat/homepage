export type FeedItem = {
  title: string;
  link: string;
  pubDate: string;
  description: string;
};

type RssFeedOptions = {
  title: string;
  link: string;
  description: string;
  selfUrl: string;
  items: FeedItem[];
};

function cdata(value: string) {
  return `<![CDATA[${value.replaceAll("]]>", "]]]]><![CDATA[>")}]]>`;
}

export function buildRssFeed({ title, link, description, selfUrl, items }: RssFeedOptions) {
  const itemsXml = items
    .map(
      (item) => `
        <item>
          <title>${cdata(item.title)}</title>
          <link>${item.link}</link>
          <guid isPermaLink="true">${item.link}</guid>
          <pubDate>${new Date(item.pubDate).toUTCString()}</pubDate>
          <description>${cdata(item.description)}</description>
        </item>`
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
      <title>${title}</title>
      <link>${link}</link>
      <description>${description}</description>
      <atom:link href="${selfUrl}" rel="self" type="application/rss+xml"/>
      <language>ja</language>
      ${itemsXml}
    </channel>
  </rss>`;
}
