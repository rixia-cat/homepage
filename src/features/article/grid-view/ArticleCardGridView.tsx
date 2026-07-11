import type { ArticleSummary } from "@/content/model";
import ArticleGridCard from "@/features/article/grid-view/ArticleGridCard";

type ArticleCardGridViewProps = {
  articles: ArticleSummary[];
};

export default function ArticleListView(props: ArticleCardGridViewProps) {
  return (
    <div className="mx-auto w-full">
      <div className="mx-auto">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-[repeat(auto-fit,minmax(18rem,1fr))]">
          {props.articles.map((article) => (
            <ArticleGridCard key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}
