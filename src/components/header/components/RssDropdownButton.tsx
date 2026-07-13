"use client";
import { Article, Note, Rss } from "@phosphor-icons/react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

const ICONSIZE = 24;

export const RssDropdownButton = () => {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className="grid size-10 place-items-center rounded-full border border-border-strong/70 text-foreground-muted transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary select-none"
          aria-label="RSSフィードを購読"
          type="button"
        >
          <Rss size={ICONSIZE} />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="z-header-popup mx-2 w-48 rounded-xl border border-border bg-surface-raised shadow-overlay p-1.5 flex flex-col gap-1.5"
          sideOffset={2}
        >
          <DropdownMenu.Label className="px-3 pb-2 pt-1.5 text-xs font-medium text-foreground-subtle select-none">
            フィードの購読
          </DropdownMenu.Label>
          <DropdownMenu.Item asChild>
            <a
              href="/blog/feed.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-9 w-full items-center justify-start px-3 text-sm font-medium text-foreground rounded-lg cursor-pointer focus:outline-none focus-visible:outline-none hover:bg-primary-soft focus:bg-primary-soft"
            >
              <Article size={20} className="mr-2 text-foreground-muted" /> Blogを購読
            </a>
          </DropdownMenu.Item>
          <DropdownMenu.Item asChild>
            <a
              href="/scribble/feed.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-9 w-full items-center justify-start px-3 text-sm font-medium text-foreground rounded-lg cursor-pointer focus:outline-none focus-visible:outline-none hover:bg-primary-soft focus:bg-primary-soft"
            >
              <Note size={20} className="mr-2 text-foreground-muted" /> Scribbleを購読
            </a>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
