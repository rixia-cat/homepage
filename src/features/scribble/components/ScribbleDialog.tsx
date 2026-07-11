"use client";

import { X } from "@phosphor-icons/react";
import * as Dialog from "@radix-ui/react-dialog";
import type { ReactElement } from "react";
import type { Scribble } from "@/content/model";
import { getScribbleVisualClasses, scribbleTapeShapeClass } from "@/features/scribble/components/scribblePaperStyles";
import dayjs from "@/util/dayjs";
import { handwriteLike } from "@/util/font";

type ScribbleDialogProps = {
  scribble: Scribble;
  children: ReactElement;
};

export default function ScribbleDialog({ scribble, children }: ScribbleDialogProps) {
  const visualClasses = getScribbleVisualClasses(scribble.id);
  const updatedAtLabel = dayjs(scribble.updatedAt).tz().format("YYYY/MM/DD HH:mm");

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-drawer bg-black/40 backdrop-blur-sm" />
        <Dialog.Content
          className={`-translate-x-1/2 -translate-y-1/2 ${scribbleTapeShapeClass} before:-top-4 fixed top-1/2 left-1/2 z-drawer w-[calc(100%-2rem)] max-w-lg ${visualClasses.tape}`}
        >
          <div
            className={`relative max-h-[min(80vh,40rem)] overflow-y-auto rounded-md border-border/70 border-r border-b p-5 shadow-overlay backdrop-blur-sm sm:p-6 ${visualClasses.dialog}`}
            style={handwriteLike.style}
          >
            <Dialog.Title className="mb-2 border-border-strong/55 border-b-2 pb-2 font-bold text-foreground/90 text-lg">
              {scribble.title}
            </Dialog.Title>
            <div className="mt-4 whitespace-pre-wrap break-words text-base text-foreground/85 leading-7">
              {scribble.body}
            </div>
            <time
              dateTime={scribble.updatedAt}
              className="mt-5 block border-border-strong/45 border-t pt-3 font-sans text-foreground-muted text-xs"
            >
              {updatedAtLabel}
            </time>
            <Dialog.Close asChild>
              <button
                aria-label="閉じる"
                className="absolute top-3 right-3 grid size-9 place-items-center rounded-lg text-foreground-muted transition-colors hover:bg-primary-soft hover:text-primary"
                type="button"
              >
                <X aria-hidden="true" size="1.2rem" />
              </button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
