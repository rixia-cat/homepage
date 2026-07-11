import { ArrowLeft, ArrowRight, ArrowUUpLeft, CalendarDots, Clock, Sparkle } from "@phosphor-icons/react/dist/ssr";
import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FloatingBottomActionBar from "@/components/floating-action/FloatingBottomActionBar";
import { contentRepository } from "@/content";
import LeadingSection from "@/features/article/leading/LeadingSection";
import ArticleMarkdown from "@/features/article/markdown/ArticleMarkdown";
import AllTagsCard from "@/features/article/tag/components/AllTagsCard";
import { extractArticleHeadings } from "@/features/article/toc/headings";
import TocCard from "@/features/article/toc/TocCard";
import { readingTimeMinutes } from "@/features/article/utils/reading-time";
import { domain } from "@/features/profile/consts/profile";
import dayjs from "@/util/dayjs";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const articles = await contentRepository.listArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps, parent: ResolvingMetadata): Promise<Metadata> {
  const [{ slug }, parentMetadata] = await Promise.all([params, parent]);
  const article = await contentRepository.getArticleBySlug(slug);

  if (!article) {
    return { title: "404 Not Found", description: "404 Not Found" };
  }

  return {
    title: `${article.title} - ${domain}`,
    description: article.description,
    openGraph: {
      ...parentMetadata.openGraph,
      title: `${article.title} - ${domain}`,
      description: article.description,
      type: "article",
      url: `https://${domain}/blog/${article.slug}`,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const [article, tags, articles] = await Promise.all([
    contentRepository.getArticleBySlug(slug),
    contentRepository.listTags(),
    contentRepository.listArticles(),
  ]);

  if (!article) notFound();

  const publishedAt = dayjs(article.publishedAt).tz().format("YYYY/MM/DD");
  const updatedAt = dayjs(article.updatedAt).tz().format("YYYY/MM/DD");
  const headings = extractArticleHeadings(article.body);
  const readingTime = readingTimeMinutes(article.body);
  const articleIndex = articles.findIndex((candidate) => candidate.slug === article.slug);
  const newerArticle = articleIndex > 0 ? articles[articleIndex - 1] : null;
  const olderArticle = articleIndex >= 0 && articleIndex < articles.length - 1 ? articles[articleIndex + 1] : null;

  return (
    <div>
      <div className="mx-auto flex w-full max-w-5xl grow gap-8 px-4 pt-4 pb-6 md:px-6 md:pt-6 md:pb-8">
        <main className="min-w-0 grow lg:max-w-[46rem]">
          <Link
            href="/blog"
            className="group -ml-2 mb-5 inline-flex min-h-10 items-center gap-2 rounded-lg px-2 font-medium text-foreground-muted text-sm transition-colors hover:bg-primary-soft/80 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
          >
            <ArrowUUpLeft
              aria-hidden="true"
              className="group-hover:-translate-x-0.5 transition-transform"
              size="1.1rem"
            />
            <span>記事一覧へ</span>
          </Link>

          <LeadingSection
            leadingImageUrl={article.leadingImage?.url ?? ""}
            leadingImageAlt={article.leadingImage?.alt}
            title={article.title}
            description={article.description}
          />

          <div className="mt-5 flex flex-row flex-wrap items-center gap-x-4 gap-y-2 text-foreground-muted text-sm">
            <p className="flex items-center gap-1.5">
              <CalendarDots aria-hidden="true" size="1.1rem" />
              <span>公開</span>
              <time dateTime={article.publishedAt}>{publishedAt}</time>
            </p>
            <p className="flex items-center gap-1.5">
              <Sparkle aria-hidden="true" size="1.1rem" />
              <span>更新</span>
              <time dateTime={article.updatedAt}>{updatedAt}</time>
            </p>
            <p className="flex items-center gap-1.5">
              <Clock aria-hidden="true" size="1.1rem" />
              <span>{readingTime}分で読めます</span>
            </p>
          </div>

          <div className="mt-3 mb-8 flex flex-row flex-wrap justify-start gap-1.5">
            {article.tags.map((tag) => (
              <Link
                href={`/tags/${tag.id}`}
                key={tag.id}
                className="rounded-full bg-primary-soft px-2.5 py-1 text-primary text-xs transition-colors hover:bg-primary/15"
              >
                {tag.label}
              </Link>
            ))}
          </div>

          {headings.length > 0 && (
            <details className="group mb-8 rounded-xl border border-border/80 bg-surface/60 px-4 py-3 lg:hidden">
              <summary className="cursor-pointer font-medium text-foreground text-sm marker:text-primary">目次</summary>
              <ol className="mt-3 space-y-2 text-sm">
                {headings.map((heading) => (
                  <li className={heading.level === 3 ? "ml-4" : ""} key={heading.id}>
                    <Link className="text-foreground-muted hover:text-primary hover:underline" href={`#${heading.id}`}>
                      {heading.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </details>
          )}

          <ArticleMarkdown blogBodyMarkdown={article.body} />

          <nav
            aria-label="記事ナビゲーション"
            className="mt-14 grid max-w-[var(--article-measure)] gap-3 border-border/70 border-t pt-7 sm:grid-cols-2"
          >
            {newerArticle ? (
              <Link
                className="group flex min-h-16 items-center gap-3 rounded-xl bg-surface/70 p-4 text-foreground transition-colors hover:bg-primary-soft"
                href={`/blog/${newerArticle.slug}`}
              >
                <ArrowLeft aria-hidden="true" />
                <span>
                  <small className="mb-0.5 block text-foreground-muted">新しい記事</small>
                  <span className="line-clamp-2 text-sm">{newerArticle.title}</span>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {olderArticle ? (
              <Link
                className="group flex min-h-16 items-center justify-end gap-3 rounded-xl bg-surface/70 p-4 text-right text-foreground transition-colors hover:bg-primary-soft"
                href={`/blog/${olderArticle.slug}`}
              >
                <span>
                  <small className="mb-0.5 block text-foreground-muted">古い記事</small>
                  <span className="line-clamp-2 text-sm">{olderArticle.title}</span>
                </span>
                <ArrowRight aria-hidden="true" />
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </main>
        <aside className="hidden w-64 shrink-0 flex-col gap-y-4 pt-16 lg:flex">
          <AllTagsCard tags={tags} />
          <div className="sticky top-20">
            <TocCard headings={headings} />
          </div>
        </aside>
      </div>
      <FloatingBottomActionBar />
    </div>
  );
}
