import { Hash } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeading from "@/components/page/PageHeading";
import { contentRepository } from "@/content";
import ArticleCardGridView from "@/features/article/grid-view/ArticleCardGridView";

type TagPageProps = { params: Promise<{ tag: string }> };

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag: tagId } = await params;
  const tag = (await contentRepository.listTags()).find((candidate) => candidate.id === tagId);
  return tag ? { title: `${tag.label} の記事`, description: `${tag.label} が付いた記事` } : {};
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag: tagId } = await params;
  const [tags, articles] = await Promise.all([
    contentRepository.listTags(),
    contentRepository.listArticlesByTag(tagId),
  ]);
  const tag = tags.find((candidate) => candidate.id === tagId);
  if (!tag) notFound();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 md:px-6 md:py-12">
      <PageHeading
        title={`${tag.label} の記事`}
        description={`${tag.count}件の記事があります。`}
        icon={<Hash size="1.35rem" />}
      />
      <ArticleCardGridView articles={articles} />
    </main>
  );
}
