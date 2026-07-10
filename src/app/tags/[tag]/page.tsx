import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="mb-6 font-bold text-3xl text-foreground">{tag.label} の記事</h1>
      <ArticleCardGridView articles={articles} />
    </main>
  );
}
