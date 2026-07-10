import { Hash } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { TagSummary } from "@/content/model";

export default function AllTagsCard({ tags }: { tags: TagSummary[] }) {
  return (
    <div className="flex flex-col rounded-2xl border border-card_border bg-card_background dark:border-card_border-dark dark:bg-card_background-dark">
      <div className="w-full overflow-hidden p-3">
        <div className="flex w-full flex-row flex-nowrap items-center border-gray-400 border-b border-dashed pb-2 align-middle dark:border-primary-dark/35">
          <Link href="/tags" className="flex flex-row flex-nowrap items-center">
            <Hash className="mr-1.5" size="1.75rem" />
            <p className="line-clamp-2 font-bold text-blueblack text-lg no-underline hover:underline dark:text-blueblack-dark">
              タグ一覧
            </p>
          </Link>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 px-3 pb-3">
        {tags.map((tag) => (
          <Link
            href={`/tags/${tag.id}`}
            key={tag.id}
            className="rounded-full border border-chip_border bg-chip_background px-2 py-1 text-sm dark:border-chip_border-dark dark:bg-chip_background-dark"
          >
            {tag.label}
            <span className="ml-2 text-gray-600 text-xs dark:text-gray-300">x{tag.count}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
