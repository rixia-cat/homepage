"use client";

import Image from "next/image";
import type { Scribble } from "@/content/model";
import ScribbleDialog from "@/features/scribble/components/ScribbleDialog";
import dayjs from "@/util/dayjs";

type ScribbleFeedListProps = {
  scribbles: Scribble[];
};

export default function ScribbleFeedList({ scribbles }: ScribbleFeedListProps) {
  return (
    <div className="divide-y divide-border/70">
      {scribbles.map((scribble) => {
        const updatedAt = dayjs(scribble.updatedAt).tz().format("YYYY/MM/DD HH:mm");
        return (
          <ScribbleDialog key={scribble.id} scribble={scribble}>
            <button
              aria-label={`${scribble.title}を読む`}
              className="group flex w-full cursor-pointer flex-col gap-3 p-4 text-left transition-colors hover:bg-primary-soft/60 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-[-2px]"
              type="button"
            >
              <span className="flex items-center gap-3">
                <Image
                  src="/image/profile/rixia.svg"
                  alt=""
                  aria-hidden="true"
                  width={36}
                  height={36}
                  className="size-9 rounded-full bg-background/70 p-1.5"
                />
                <span className="min-w-0">
                  <span className="block font-semibold text-foreground text-sm leading-tight">{scribble.title}</span>
                  <span className="mt-1.5 block font-sans text-foreground-subtle text-xs">rixia · {updatedAt}</span>
                </span>
              </span>
              <span className="line-clamp-3 break-words text-foreground-muted text-sm leading-6 transition-colors group-hover:text-foreground">
                {scribble.body}
              </span>
            </button>
          </ScribbleDialog>
        );
      })}
    </div>
  );
}
