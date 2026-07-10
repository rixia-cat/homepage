import { BookOpenText } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { ArticleHeading } from "./headings";

export default function TocCard({ headings }: { headings: ArticleHeading[] }) {
  return (
    <section className="w-full rounded-lg border border-border bg-surface p-4" aria-labelledby="toc-title">
      <h2 id="toc-title" className="flex items-center gap-2 font-bold text-foreground text-lg">
        <BookOpenText aria-hidden="true" size="1.5rem" /> 目次
      </h2>
      <ol className="mt-3 space-y-2 text-sm">
        {headings.map((heading) => (
          <li className={heading.level === 3 ? "ml-4" : ""} key={heading.id}>
            <Link className="text-foreground-muted hover:text-primary hover:underline" href={`#${heading.id}`}>
              {heading.label}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
