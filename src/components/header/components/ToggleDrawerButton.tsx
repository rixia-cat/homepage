"use client";

import { List } from "@phosphor-icons/react/dist/ssr";
import * as Dialog from "@radix-ui/react-dialog";
import SiteDrawerContent from "./SiteDrawerContent";

const ICONSIZE = 24;

export default function ToggleDrawerButton() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          aria-label="サイドドロワーを表示"
          className="mr-1 grid size-10 place-items-center rounded-full border border-border-strong/70 text-foreground-muted transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary md:hidden select-none"
          type="button"
        >
          <List size={ICONSIZE} />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-drawer bg-black/40 backdrop-blur-sm" />
        <SiteDrawerContent />
      </Dialog.Portal>
    </Dialog.Root>
  );
}
