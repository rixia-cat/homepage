import { Hash } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { TagSummary } from "@/content/model";

export default function AllTagsCard({ tags }: { tags: TagSummary[] }) {
  return (
    <div className="rounded-xl border border-border/80 bg-surface/60 p-4 shadow-sm">
      <Link href="/tags" className="group flex min-h-11 items-center gap-2 border-border/70 border-b pb-3">
        <span className="grid size-8 place-items-center rounded-lg bg-primary-soft text-primary">
          <Hash aria-hidden="true" size="1.15rem" />
        </span>
        <span className="font-semibold text-foreground text-sm transition-colors group-hover:text-primary">
          タグ一覧
        </span>
      </Link>
      <div className="mt-4 flex flex-wrap gap-1.5">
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
