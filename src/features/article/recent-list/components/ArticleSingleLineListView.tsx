import { CalendarDots } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { ArticleSummary } from "@/content/model";
import ArticleImageThumbnail from "@/features/article/components/ArticleImageThumbnail";
import dayjs from "@/util/dayjs";

type ArticleSingleLineListProps = {
  articles: ArticleSummary[];
  andmoreCount: number;
};

export default function ArticleSingleLineList({ articles, andmoreCount }: ArticleSingleLineListProps) {
  return (
    <div className="max-h-full w-full overflow-y-auto">
      <ul className="flex flex-col flex-nowrap">
        {articles.map((article) => {
          const publishedAtStr = dayjs(article.publishedAt).tz().format("YYYY/MM/DD");
          const updatedAtStr = dayjs(article.updatedAt).tz().format("YYYY/MM/DD");
          return (
            <li
              key={article.slug}
              className="group relative flex flex-col border-border/70 border-b p-3 last:border-b-0 hover:bg-primary-soft/70"
            >
              <Link
                aria-label={`${article.title}を読む`}
                href={`/blog/${article.slug}`}
                className="absolute inset-0 z-0 rounded-lg focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-[-2px]"
              />
              <div className="pointer-events-none relative z-10 flex flex-row flex-nowrap items-center justify-start">
                <div className="h-16 max-h-16 min-h-16 w-20 min-w-20 max-w-20 overflow-hidden rounded-lg">
                  <ArticleImageThumbnail title={article.title} leadingImage={article.leadingImage} />
                </div>

                <div className="flex min-w-0 grow flex-wrap py-0.5 pr-1 pl-3 sm:flex-row sm:flex-nowrap">
                  <div className="flex w-full flex-col flex-nowrap sm:min-w-0 sm:flex-1">
                    {/* タイトル */}
                    <h3 className="mb-1 line-clamp-2 font-semibold text-foreground text-sm transition-colors group-hover:text-primary">
                      {article.title}
                    </h3>

                    {/* タグ */}
                    <div className="pointer-events-auto mt-1.5 flex flex-nowrap gap-1.5 overflow-auto">
                      {article.tags.map((tag) => (
                        <Link
                          key={tag.id}
                          href={`/tags/${tag.id}`}
                          className="rounded-full bg-primary-soft px-2 py-0.5 text-primary text-xs hover:bg-primary-soft/70"
                        >
                          {tag.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 flex w-full flex-wrap items-center gap-x-3 gap-y-1 border-border/60 border-t pt-2 text-[0.6875rem] text-foreground-subtle sm:mt-0 sm:w-auto sm:shrink-0 sm:flex-col sm:items-start sm:justify-center sm:gap-y-1 sm:border-t-0 sm:pt-0 sm:pl-3">
                    <p className="flex items-center gap-1">
                      <CalendarDots aria-hidden="true" size="0.9rem" />
                      <span>公開</span>
                      <time dateTime={article.publishedAt}>{publishedAtStr}</time>
                    </p>
                    {updatedAtStr !== publishedAtStr && (
                      <p className="flex items-center gap-1">
                        <span>更新</span>
                        <time dateTime={article.updatedAt}>{updatedAtStr}</time>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
        {andmoreCount >= 10 && (
          <li className="flex flex-row items-center justify-start py-2">
            <Link href="/blog" className="hover:underline">
              <span className="font-medium text-base text-gray-500 dark:text-gray-400">
                ... {andmoreCount} more articles.
              </span>
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}
