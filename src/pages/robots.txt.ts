import type { APIRoute } from "astro";

const AI_TRAINING_CRAWLERS = [
  "GPTBot",
  "Google-Extended",
  "CCBot",
  "ClaudeBot",
  "anthropic-ai",
  "Bytespider",
  "Applebot-Extended",
  "Meta-ExternalAgent",
];

export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL("sitemap-index.xml", site).href;
  const disallowBlocks = AI_TRAINING_CRAWLERS.map((agent) => `User-agent: ${agent}\nDisallow: /`).join("\n\n");

  const body = `User-agent: *
Allow: /

# Disallow AI training crawlers while keeping search and retrieval bots allowed
${disallowBlocks}

Sitemap: ${sitemapUrl}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
