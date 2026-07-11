import { CalendarDots, Sparkle } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { ArticleSummary } from "@/content/model";
import ArticleImageThumbnail from "@/features/article/components/ArticleImageThumbnail";
import dayjs from "@/util/dayjs";

type Props = {
  article: ArticleSummary;
};

export default function ArticleGridCard(props: Props) {
  const publishedAtStr = dayjs(props.article.publishedAt).tz().format("YYYY/MM/DD");
  const updatedAtStr = dayjs(props.article.updatedAt).tz().format("YYYY/MM/DD");

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border/80 bg-surface/75 shadow-sm transition-[border-color,box-shadow] duration-200 focus-within:border-primary/45 focus-within:shadow-card hover:border-primary/35 hover:shadow-card">
      <Link href={`/blog/${props.article.slug}`} className="group flex grow flex-col focus-visible:outline-none">
        <div className="h-28 w-full overflow-hidden border-border/60 border-b bg-surface-muted sm:h-36">
          <ArticleImageThumbnail title={props.article.title} leadingImage={props.article.leadingImage} />
        </div>
        <div className="flex grow flex-col px-4 pt-4 pb-3">
          <h2 className="line-clamp-2 font-semibold text-foreground text-lg leading-snug transition-colors group-hover:text-primary">
            {props.article.title}
          </h2>
          <p className="mt-2 line-clamp-2 text-foreground-muted text-sm leading-relaxed">{props.article.description}</p>
        </div>
      </Link>

      <div className="flex flex-col gap-3 px-4 pb-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-foreground-muted text-xs">
          <p className="flex items-center gap-1">
            <CalendarDots aria-hidden="true" size="1rem" />
            <span>公開</span>
            <time dateTime={props.article.publishedAt}>{publishedAtStr}</time>
          </p>
          <p className="flex items-center gap-1">
            <Sparkle aria-hidden="true" size="1rem" />
            <span>更新</span>
            <time dateTime={props.article.updatedAt}>{updatedAtStr}</time>
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {props.article.tags.map((tag) => (
            <Link
              key={tag.id}
              href={`/tags/${tag.id}`}
              className="rounded-full bg-primary-soft px-2.5 py-1 text-primary text-xs transition-colors hover:bg-primary/15"
            >
              {tag.label}
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
