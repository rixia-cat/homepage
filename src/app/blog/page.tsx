import { BookOpenText } from "@phosphor-icons/react/dist/ssr";
import type { Metadata, ResolvingMetadata } from "next";
import PageHeading from "@/components/page/PageHeading";
import { contentRepository } from "@/content";
import ArticleCardGridView from "@/features/article/grid-view/ArticleCardGridView";
import AllTagsCard from "@/features/article/tag/components/AllTagsCard";
import ProfileCard from "@/features/profile/components/ProfileCard";

// biome-ignore lint/correctness/noEmptyPattern: Next.js passes no route parameters for this page.
export async function generateMetadata({}, parent: ResolvingMetadata): Promise<Metadata> {
  const parentMetadata = await parent;
  return {
    title: "blog - rixia.dev",
    description: "ブログ記事一覧",
    openGraph: {
      ...parentMetadata.openGraph,
      title: "blog - rixia.dev",
      description: "ブログ記事一覧",
      type: "website",
      url: "https://rixia.dev/blog",
    },
  };
}

export default async function ArticlePage() {
  const [articles, tags] = await Promise.all([contentRepository.listArticles(), contentRepository.listTags()]);

  return (
    <div className="mx-auto flex w-full max-w-5xl grow gap-8 px-4 py-8 md:px-6 md:py-12">
      <main className="min-w-0 grow">
        <PageHeading
          title="記事一覧"
          description="技術のことと、日々の小さな記録。"
          icon={<BookOpenText size="1.35rem" />}
        />
        <ArticleCardGridView articles={articles} />
      </main>
      <aside className="hidden w-64 shrink-0 flex-col gap-y-4 pt-[7.75rem] lg:flex">
        <AllTagsCard tags={tags} />
        <ProfileCard />
      </aside>
    </div>
  );
}
