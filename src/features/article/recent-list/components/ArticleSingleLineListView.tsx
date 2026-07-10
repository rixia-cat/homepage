import { CalendarDots, Sparkle } from "@phosphor-icons/react/dist/ssr";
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
            <li key={article.slug} className="flex flex-col p-2 hover:bg-primary/10 dark:hover:bg-primary-dark/15">
              <div className="flex flex-row flex-nowrap items-center justify-start">
                <div className="h-16 max-h-16 min-h-16 w-24 min-w-24 max-w-24">
                  <ArticleImageThumbnail title={article.title} leadingImage={article.leadingImage} />
                </div>

                <div className="flex grow flex-wrap py-1 pr-2 pl-3 sm:flex-row sm:flex-nowrap">
                  <div className="flex w-full flex-col flex-nowrap">
                    {/* タイトル */}
                    <Link
                      href={`/blog/${article.slug}`}
                      className="mb-1 line-clamp-2 font-medium text-base text-blueblack hover:underline dark:text-blueblack-dark"
                    >
                      {article.title}
                    </Link>

                    {/* タグ */}
                    <div className="my-1 flex flex-nowrap gap-1 overflow-auto">
                      {article.tags.map((tag) => (
                        <Link
                          key={tag.id}
                          href={`/tags/${tag.id}`}
                          className="rounded-full border border-chip_border bg-chip_background px-2 py-1 text-xs dark:border-chip_border-dark dark:bg-chip_background-dark"
                        >
                          {tag.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col flex-nowrap justify-center gap-1">
                    {/* 公開日時 */}
                    <p className="flex h-6 items-center rounded-full border border-gray-300 px-1.5 text-gray-600 text-xs dark:border-gray-700 dark:text-gray-300">
                      <CalendarDots size="1.2rem" className="mr-1" />
                      <span className="align-middle">公開: {publishedAtStr}</span>
                    </p>
                    {/* 更新日時 */}
                    <p className="flex h-6 items-center rounded-full border border-gray-300 px-1.5 text-gray-600 text-xs dark:border-gray-700 dark:text-gray-300">
                      <Sparkle size="1.2rem" className="mr-1" />
                      <span className="align-middle">更新: {updatedAtStr}</span>
                    </p>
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
