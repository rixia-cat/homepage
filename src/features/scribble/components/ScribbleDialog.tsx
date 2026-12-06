import { X } from "@phosphor-icons/react";
import * as Dialog from "@radix-ui/react-dialog";
import type { ReactElement } from "react";
import type { Scribble } from "@/content/model";
import { getScribbleVisualClasses, scribbleTapeShapeClass } from "@/features/scribble/components/scribblePaperStyles";
import dayjs from "@/util/dayjs";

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
        <Dialog.Overlay className="z-drawer fixed inset-0 bg-black/40 backdrop-blur-sm" />
        <Dialog.Content
          className={`-translate-x-1/2 -translate-y-1/2 ${scribbleTapeShapeClass} z-drawer fixed top-1/2 left-1/2 w-[calc(100%-2rem)] max-w-lg before:-top-4 ${visualClasses.tape}`}
        >
          <div
            className={`border-border/70 font-handwrite shadow-overlay relative max-h-[min(80vh,40rem)] overflow-y-auto rounded-md border-r border-b p-5 backdrop-blur-sm sm:p-6 ${visualClasses.dialog}`}
          >
            <Dialog.Title className="border-border-strong/55 text-foreground/90 mb-2 border-b-2 pb-2 text-lg font-bold">
              {scribble.title}
            </Dialog.Title>
            <div className="text-foreground/85 mt-4 text-base leading-7 break-words whitespace-pre-wrap">
              {scribble.body}
            </div>
            <time
              dateTime={scribble.updatedAt}
              className="border-border-strong/45 text-foreground-muted mt-5 block border-t pt-3 font-sans text-xs"
            >
              {updatedAtLabel}
            </time>
            <Dialog.Close asChild>
              <button
                aria-label="閉じる"
                className="text-foreground-muted hover:bg-primary-soft hover:text-primary absolute top-3 right-3 grid size-9 place-items-center rounded-lg transition-colors"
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
