import { createMarkdownProcessor, rehypeHeadingIds } from "@astrojs/markdown-remark";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { rehypeArticle } from "@/lib/markdown/rehype-article";

type MarkdownProcessor = Awaited<ReturnType<typeof createMarkdownProcessor>>;

let processorPromise: Promise<MarkdownProcessor> | null = null;

function getMarkdownProcessor(): Promise<MarkdownProcessor> {
  if (!processorPromise) {
    processorPromise = createMarkdownProcessor({
      shikiConfig: {
        theme: "one-dark-pro",
      },
      rehypePlugins: [rehypeHeadingIds, rehypeAutolinkHeadings, rehypeArticle],
    });
  }
  return processorPromise;
}

export type RenderedMarkdown = {
  html: string;
  headings: { depth: number; slug: string; text: string }[];
};

export async function renderArticleMarkdown(markdown: string): Promise<RenderedMarkdown> {
  const processor = await getMarkdownProcessor();
  const result = await processor.render(markdown);
  const headings = (result.metadata?.headings ?? []).map((heading) => ({
    depth: heading.depth,
    slug: heading.slug,
    text: heading.text,
  }));
  return { html: result.code, headings };
}
