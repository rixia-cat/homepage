import { BookOpenText } from "@phosphor-icons/react/dist/ssr";
import ActiveTocLinks from "./ActiveTocLinks";
import type { ArticleHeading } from "./headings";

export default function TocCard({ headings }: { headings: ArticleHeading[] }) {
  return (
    <section className="w-full rounded-xl border border-border/80 bg-surface/60 p-4" aria-labelledby="toc-title">
      <h2 id="toc-title" className="flex items-center gap-2 font-semibold text-foreground text-sm tracking-wide">
        <BookOpenText aria-hidden="true" className="text-primary" size="1.15rem" /> 目次
      </h2>
      <ActiveTocLinks headings={headings} />
    </section>
  );
}
