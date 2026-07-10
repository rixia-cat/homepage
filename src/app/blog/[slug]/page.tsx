import { ArrowUUpLeft, CalendarDots, Sparkle } from "@phosphor-icons/react/dist/ssr";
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
  const [article, tags] = await Promise.all([contentRepository.getArticleBySlug(slug), contentRepository.listTags()]);

  if (!article) notFound();

  const publishedAt = dayjs(article.publishedAt).tz().format("YYYY/MM/DD");
  const updatedAt = dayjs(article.updatedAt).tz().format("YYYY/MM/DD");
  const headings = extractArticleHeadings(article.body);

  return (
    <div>
      <div className="mx-auto flex max-w-full grow justify-center lg:max-w-screen-lg">
        <main className="mx-auto max-w-full grow grid-cols-1 grid-rows-1 px-4 py-4 md:max-w-screen-md lg:mr-4">
          <Link
            href="/blog"
            className="mb-4 inline-flex rounded-2xl px-1 hover:bg-primary/10 hover:underline dark:hover:bg-primary-dark/15"
          >
            <span className="flex flex-row items-center gap-2">
              <ArrowUUpLeft size="1.4rem" className="text-gray-500 dark:text-gray-300" />
              <span className="text-gray-500 text-sm dark:text-gray-300">記事一覧へ</span>
            </span>
          </Link>

          <LeadingSection
            leadingImageUrl={article.leadingImage?.url ?? ""}
            title={article.title}
            description={article.description}
          />

          <div className="my-4 flex flex-row flex-wrap justify-start gap-2">
            <p className="flex items-center rounded-2xl border border-gray-300 px-1.5 py-0.5 text-gray-600 text-sm dark:border-gray-700 dark:text-gray-300">
              <CalendarDots size="1.5rem" className="mr-1" />
              <span className="mr-1">公開:</span>
              <time dateTime={article.publishedAt}>{publishedAt}</time>
            </p>
            <p className="flex items-center rounded-2xl border border-gray-300 px-1.5 py-0.5 text-gray-600 text-sm dark:border-gray-700 dark:text-gray-300">
              <Sparkle size="1.5rem" className="mr-1" />
              <span className="mr-1">更新:</span>
              <time dateTime={article.updatedAt}>{updatedAt}</time>
            </p>
          </div>

          <div className="mt-4 mb-6 flex flex-row flex-wrap justify-start gap-2">
            {article.tags.map((tag) => (
              <Link
                href={`/tags/${tag.id}`}
                key={tag.id}
                className="rounded-2xl border border-gray-300 bg-gray-100 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-800"
              >
                {tag.label}
              </Link>
            ))}
          </div>

          {headings.length > 0 && (
            <details className="mb-6 rounded-lg border border-border bg-surface p-4 lg:hidden">
              <summary className="cursor-pointer font-semibold text-foreground">目次</summary>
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
        </main>
        <aside className="mt-52 hidden w-64 min-w-64 max-w-64 flex-col gap-y-4 px-2 py-6 lg:flex">
          <AllTagsCard tags={tags} />
          <div className="sticky top-16">
            <TocCard headings={headings} />
          </div>
        </aside>
      </div>
      <FloatingBottomActionBar />
    </div>
  );
}
