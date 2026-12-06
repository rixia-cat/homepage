import type { Scribble } from "@/content/model";
import ScribbleDialog from "@/features/scribble/components/ScribbleDialog";
import dayjs from "@/util/dayjs";

type ScribbleFeedProps = {
  scribbles: Scribble[];
};

export default function ScribbleFeed({ scribbles }: ScribbleFeedProps) {
  return (
    <div className="divide-border/70 divide-y">
      {scribbles.map((scribble) => {
        const updatedAt = dayjs(scribble.updatedAt).tz().format("YYYY/MM/DD HH:mm");
        return (
          <ScribbleDialog key={scribble.id} scribble={scribble}>
            <button
              className="group hover:bg-primary-soft/60 focus-visible:outline-primary flex w-full cursor-pointer flex-col gap-3 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
              type="button"
            >
              <span className="flex items-center gap-3">
                <img
                  src="/image/profile/rixia.svg"
                  alt=""
                  aria-hidden="true"
                  width={36}
                  height={36}
                  className="bg-background/70 size-9 rounded-full p-1.5"
                  loading="lazy"
                  decoding="async"
                />
                <span className="min-w-0">
                  <span className="text-foreground block text-sm leading-tight font-semibold">{scribble.title}</span>
                  <span className="text-foreground-subtle mt-1.5 block font-sans text-xs">rixia · {updatedAt}</span>
                </span>
              </span>
              <span className="text-foreground-muted group-hover:text-foreground line-clamp-3 text-sm leading-6 break-words transition-colors">
                {scribble.body}
              </span>
            </button>
          </ScribbleDialog>
        );
      })}
    </div>
  );
}
