import { Article, Note, Rss } from "@phosphor-icons/react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

const ICON_SIZE = 24;

export default function RssMenu() {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>
        <button
          className="border-border-strong/70 text-foreground-muted hover:border-primary/40 hover:bg-primary-soft hover:text-primary grid size-10 place-items-center rounded-full border transition-colors select-none"
          aria-label="RSSフィードを購読"
          type="button"
        >
          <Rss size={ICON_SIZE} />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="z-header-popup border-border bg-surface-raised shadow-overlay mx-2 flex w-48 flex-col gap-1.5 rounded-xl border p-1.5"
          sideOffset={2}
        >
          <DropdownMenu.Label className="text-foreground-subtle px-3 pt-1.5 pb-2 text-xs font-medium select-none">
            フィードの購読
          </DropdownMenu.Label>
          <DropdownMenu.Item asChild>
            <a
              href="/blog/feed.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:bg-primary-soft focus:bg-primary-soft flex min-h-9 w-full cursor-pointer items-center justify-start rounded-lg px-3 text-sm font-medium focus:outline-none focus-visible:outline-none"
            >
              <Article size={20} className="text-foreground-muted mr-2" /> Blogを購読
            </a>
          </DropdownMenu.Item>
          <DropdownMenu.Item asChild>
            <a
              href="/scribble/feed.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:bg-primary-soft focus:bg-primary-soft flex min-h-9 w-full cursor-pointer items-center justify-start rounded-lg px-3 text-sm font-medium focus:outline-none focus-visible:outline-none"
            >
              <Note size={20} className="text-foreground-muted mr-2" /> Scribbleを購読
            </a>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
