import { loadRenderers } from "astro:container";
import { getContainerRenderer as getReactContainerRenderer } from "@astrojs/react/container-renderer";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import type { TagSummary } from "@/content/model";
import { toArticleHeadings } from "@/features/article/toc/headings";
import globalsCss from "@/styles/globals.css?inline";
import BlogPreview from "./BlogPreview.astro";
import GenericPreview from "./GenericPreview.astro";
import { renderArticleMarkdown } from "./markdown";
import ScribblePreview from "./ScribblePreview.astro";
import type { RenderPreviewRequest, RenderPreviewResponse } from "./types";
import { normalizeBlogFrontmatter, normalizeScribbleFrontmatter } from "./validation";

export type { RenderPreviewRequest, RenderPreviewResponse } from "./types";

const SITE_ORIGIN = "https://rixia.dev";

let containerPromise: Promise<AstroContainer> | null = null;

function getContainer(): Promise<AstroContainer> {
  if (!containerPromise) {
    containerPromise = (async () => {
      const renderers = await loadRenderers([getReactContainerRenderer()]);
      return AstroContainer.create({
        renderers,
        astroConfig: {
          site: SITE_ORIGIN,
        },
      });
    })();
  }
  return containerPromise;
}

function splitDocumentHtml(html: string): { headHtml: string; bodyHtml: string; bodyClass?: string } {
  const headMatch = /<head[^>]*>([\s\S]*?)<\/head>/i.exec(html);
  const bodyMatch = /<body([^>]*)>([\s\S]*?)<\/body>/i.exec(html);

  const rawHeadHtml = headMatch?.[1] ?? "";
  const styleTag = `<style data-preview-styles>${globalsCss}</style>`;
  const headHtml = rawHeadHtml.includes("--color-background") ? rawHeadHtml : `${rawHeadHtml}${styleTag}`;
  const bodyAttrs = bodyMatch?.[1] ?? "";
  const bodyHtml = bodyMatch?.[2] ?? html;
  const classMatch = /\bclass="([^"]*)"/i.exec(bodyAttrs);

  return {
    headHtml,
    bodyHtml,
    ...(classMatch ? { bodyClass: classMatch[1] } : {}),
  };
}

export async function renderPreview(request: RenderPreviewRequest): Promise<RenderPreviewResponse> {
  if (request.version !== 1) {
    throw new Error(`Unsupported preview request version: ${String(request.version)}`);
  }

  const container = await getContainer();

  if (request.collection === "blog") {
    const { article, warnings } = normalizeBlogFrontmatter(request.frontmatter, request.slugOrId, request.body);
    const { html: renderedMarkdown, headings: rawHeadings } = await renderArticleMarkdown(request.body);
    const headings = toArticleHeadings(rawHeadings);
    const tags: TagSummary[] = article.tags.map((tag) => ({ ...tag, count: 1 }));

    const documentHtml = await container.renderToString(BlogPreview, {
      partial: false,
      props: {
        article,
        headings,
        tags,
        bodyHtml: renderedMarkdown,
      },
      request: new Request(`${SITE_ORIGIN}/blog/${encodeURIComponent(article.slug)}`),
    });

    const { headHtml, bodyHtml, bodyClass } = splitDocumentHtml(documentHtml);
    return {
      version: 1,
      headHtml,
      bodyHtml,
      ...(bodyClass !== undefined ? { bodyClass } : {}),
      warnings,
    };
  }

  if (request.collection === "scribble") {
    const { scribble, warnings } = normalizeScribbleFrontmatter(request.frontmatter, request.slugOrId, request.body);

    const documentHtml = await container.renderToString(ScribblePreview, {
      partial: false,
      props: { scribble },
      request: new Request(`${SITE_ORIGIN}/scribble`),
    });

    const { headHtml, bodyHtml, bodyClass } = splitDocumentHtml(documentHtml);
    return {
      version: 1,
      headHtml,
      bodyHtml,
      ...(bodyClass !== undefined ? { bodyClass } : {}),
      warnings,
    };
  }

  const warnings = [`Unknown collection "${request.collection}"; rendered with generic markdown preview.`];
  const { html: renderedMarkdown } = await renderArticleMarkdown(request.body);
  const title =
    typeof request.frontmatter.title === "string" && request.frontmatter.title.trim().length > 0
      ? request.frontmatter.title
      : request.slugOrId || "(無題)";
  const description = typeof request.frontmatter.description === "string" ? request.frontmatter.description : "";

  const documentHtml = await container.renderToString(GenericPreview, {
    partial: false,
    props: {
      title,
      description,
      bodyHtml: renderedMarkdown,
    },
    request: new Request(`${SITE_ORIGIN}/`),
  });

  const { headHtml, bodyHtml, bodyClass } = splitDocumentHtml(documentHtml);
  return {
    version: 1,
    headHtml,
    bodyHtml,
    ...(bodyClass !== undefined ? { bodyClass } : {}),
    warnings,
  };
}
