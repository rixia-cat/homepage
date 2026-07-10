import { contentRepository } from "@/content";
import ArticleSingleLineListView from "@/features/article/recent-list/components/ArticleSingleLineListView";

export default async function RecentArticleSingleLineListView() {
  const MAX_SHOW_COUNT = 10;
  const allArticles = await contentRepository.listArticles();
  const articles = allArticles.slice(0, MAX_SHOW_COUNT);
  const andmoreCount = Math.max(allArticles.length - MAX_SHOW_COUNT, 0);

  return <ArticleSingleLineListView articles={articles} andmoreCount={andmoreCount} />;
}
