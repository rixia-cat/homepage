"use client";

import type { Scribble } from "@/content/model";
import ScribbleDialog from "@/features/scribble/components/ScribbleDialog";
import { getScribbleVisualClasses, scribbleTapeShapeClass } from "@/features/scribble/components/scribblePaperStyles";
import dayjs from "@/util/dayjs";
import { handwriteLike } from "@/util/font";

type ScribbleCardProps = {
  scribble: Scribble;
};

const MAX_PREVIEW_CHARS = 140;

function truncateText(text: string) {
  const characters = Array.from(text);
  return characters.length > MAX_PREVIEW_CHARS ? `${characters.slice(0, MAX_PREVIEW_CHARS).join("")}…` : text;
}

export default function ScribbleCard({ scribble }: ScribbleCardProps) {
  const isTruncated = Array.from(scribble.body).length > MAX_PREVIEW_CHARS;
  const updatedAtLabel = dayjs(scribble.updatedAt).tz().format("YYYY/MM/DD HH:mm");
  const visualClasses = getScribbleVisualClasses(scribble.id);

  return (
    <ScribbleDialog scribble={scribble}>
      <button
        type="button"
        aria-label={`${scribble.title}を読む`}
        className={`group before:-top-4 relative mb-6 inline-block w-full cursor-pointer appearance-none break-inside-avoid rounded-md border-0 border-border/70 border-r border-b bg-transparent p-4 text-left shadow-sm transition-[filter,box-shadow] duration-200 ${scribbleTapeShapeClass} hover:shadow-card hover:brightness-105 focus-visible:outline-2 focus-visible:outline-primary ${visualClasses.card}`}
      >
        <span className="flex flex-col" style={handwriteLike.style}>
          <span className="mb-2 border-border-strong/55 border-b-2 pb-2 font-bold text-base text-foreground/90 transition-colors group-hover:text-primary">
            {scribble.title}
          </span>
          <span className="break-words font-semibold text-[0.8125rem] text-foreground/85 leading-relaxed">
            {truncateText(scribble.body)}
          </span>
          <span className="mt-3 flex items-center justify-between gap-3 font-sans text-[0.6875rem] text-foreground-muted">
            <time dateTime={scribble.updatedAt}>{updatedAtLabel}</time>
            {isTruncated && (
              <span className="whitespace-nowrap text-primary/75 text-xs transition-colors group-hover:text-primary">
                全文を読む
              </span>
            )}
          </span>
        </span>
      </button>
    </ScribbleDialog>
  );
}
