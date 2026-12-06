import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { rehypeArticle } from "./src/lib/markdown/rehype-article.ts";

export default defineConfig({
  site: "https://rixia.dev",
  prefetch: true,
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      theme: "one-dark-pro",
    },
    processor: unified({
      rehypePlugins: [rehypeHeadingIds, rehypeAutolinkHeadings, rehypeArticle],
    }),
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "M PLUS 2",
      cssVariable: "--font-m-plus-2",
      weights: ["400 700"],
      subsets: ["latin", "japanese"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Nunito",
      cssVariable: "--font-nunito",
      weights: ["400 700"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Urbanist",
      cssVariable: "--font-urbanist",
      weights: ["400 700"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Zen Kurenaido",
      cssVariable: "--font-zen-kurenaido",
      weights: [400],
      subsets: ["latin", "japanese"],
      fallbacks: ["sans-serif"],
    },
  ],
});
