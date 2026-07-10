import { Book } from "@phosphor-icons/react/dist/ssr";
import type { Metadata, ResolvingMetadata } from "next";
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
    <div className="mx-auto flex max-w-full grow justify-center lg:max-w-screen-lg">
      {/* <aside className="w-64 min-w-64 max-w-64 p-4  border-x-2 hidden lg:block">
                <h1 className="text-2xl font-bold mb-4">Side</h1>
            </aside> */}

      <main className="max-w-full grow px-4 py-6 md:max-w-screen-md">
        <div className="h-14">
          <h1 className="items-top flex flex-row flex-nowrap">
            <Book className="mr-2" size="2.3rem" />
            <span className="font-bold text-2xl text-blueblack dark:text-blueblack-dark"> 記事一覧</span>
          </h1>
        </div>
        <ArticleCardGridView articles={articles} />
      </main>
      <aside className="mt-14 hidden w-64 min-w-64 max-w-64 flex-col gap-y-4 px-2 py-6 lg:flex">
        <AllTagsCard tags={tags} />
        <ProfileCard />
      </aside>
    </div>
  );
}
