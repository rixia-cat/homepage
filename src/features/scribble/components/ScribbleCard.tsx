import type { Scribble } from "@/content/model";
import ScribbleDialog from "@/features/scribble/components/ScribbleDialog";
import { getScribbleVisualClasses, scribbleTapeShapeClass } from "@/features/scribble/components/scribblePaperStyles";
import dayjs from "@/util/dayjs";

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
        className={`group border-border/70 font-handwrite relative mb-6 inline-block w-full cursor-pointer appearance-none break-inside-avoid rounded-md border-0 border-r border-b bg-transparent p-4 text-left shadow-sm transition-[filter,box-shadow] duration-200 before:-top-4 ${scribbleTapeShapeClass} hover:shadow-card focus-visible:outline-primary hover:brightness-105 focus-visible:outline-2 ${visualClasses.card}`}
      >
        <span className="flex flex-col">
          <span className="border-border-strong/55 text-foreground/90 group-hover:text-primary mb-2 border-b-2 pb-2 text-base font-bold transition-colors">
            {scribble.title}
          </span>
          <span className="text-foreground/85 text-[0.8125rem] leading-relaxed font-semibold break-words">
            {truncateText(scribble.body)}
          </span>
          <span className="text-foreground-muted mt-3 flex items-center justify-between gap-3 font-sans text-[0.6875rem]">
            <time dateTime={scribble.updatedAt}>{updatedAtLabel}</time>
            {isTruncated && (
              <span className="text-primary/75 group-hover:text-primary text-xs whitespace-nowrap transition-colors">
                全文を読む
              </span>
            )}
          </span>
        </span>
      </button>
    </ScribbleDialog>
  );
}
