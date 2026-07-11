import { Hash } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeading from "@/components/page/PageHeading";
import { contentRepository } from "@/content";

export const metadata: Metadata = { title: "タグ一覧", description: "ブログ記事のタグ一覧" };

export default async function TagsPage() {
  const tags = await contentRepository.listTags();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 md:px-6 md:py-12">
      <PageHeading title="タグ一覧" description="記事をテーマから探せます。" icon={<Hash size="1.35rem" />} />
      <ul className="flex flex-wrap gap-3">
        {tags.map((tag) => (
          <li key={tag.id}>
            <Link
              className="inline-flex min-h-11 items-center rounded-full border border-chip-border bg-surface-muted px-3 text-foreground text-sm hover:bg-primary-soft"
              href={`/tags/${tag.id}`}
            >
              {tag.label}
              <span className="ml-2 text-foreground-muted">{tag.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
