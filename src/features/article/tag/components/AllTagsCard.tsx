import { Hash } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { TagSummary } from "@/content/model";

export default function AllTagsCard({ tags }: { tags: TagSummary[] }) {
  return (
    <div className="flex flex-col rounded-xl border border-border/80 bg-surface/60">
      <div className="w-full overflow-hidden px-4 pt-4 pb-3">
        <div className="flex w-full flex-row flex-nowrap items-center border-border/70 border-b pb-3 align-middle">
          <Link href="/tags" className="flex flex-row flex-nowrap items-center">
            <Hash className="mr-2 text-primary" size="1.15rem" />
            <p className="line-clamp-2 font-semibold text-foreground text-sm tracking-wide hover:text-primary">
              タグ一覧
            </p>
          </Link>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 px-4 pb-4">
        {tags.map((tag) => (
          <Link
            href={`/tags/${tag.id}`}
            key={tag.id}
            className="rounded-full bg-primary-soft px-2.5 py-1 text-primary text-xs transition-colors hover:bg-primary/15"
          >
            {tag.label}
            <span className="ml-1.5 text-foreground-muted">{tag.count}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
