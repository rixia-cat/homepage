import { List, XCircle } from "@phosphor-icons/react";
import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { leadingPageLinks } from "@/components/header/consts/leading-pages";
import { normalizePath } from "@/lib/url";

const ICON_SIZE = 24;

const pageLinks = [{ label: "home", url: "/", description: "ホーム" }, ...leadingPageLinks];

type SiteDrawerProps = {
  currentPath: string;
};

export default function SiteDrawer({ currentPath }: SiteDrawerProps) {
  const [activePath, setActivePath] = useState(currentPath);

  useEffect(() => {
    const sync = () => setActivePath(normalizePath(window.location.pathname));
    sync();
    document.addEventListener("astro:page-load", sync);
    return () => document.removeEventListener("astro:page-load", sync);
  }, []);

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          aria-label="サイドドロワーを表示"
          className="border-border-strong/70 text-foreground-muted hover:border-primary/40 hover:bg-primary-soft hover:text-primary mr-1 grid size-10 place-items-center rounded-full border transition-colors select-none md:hidden"
          type="button"
        >
          <List size={ICON_SIZE} />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="z-drawer fixed inset-0 bg-black/40 backdrop-blur-sm" />
        <Dialog.Content className="z-drawer border-border bg-surface/80 shadow-overlay fixed top-0 left-0 h-full w-80 max-w-[calc(100%-2rem)] border-r backdrop-blur-md">
          <div className="flex h-14 w-full items-center px-4">
            <Dialog.Close asChild>
              <button
                aria-label="サイドドロワーを閉じる"
                className="border-border-strong/70 text-foreground-muted hover:border-primary/40 hover:bg-primary-soft hover:text-primary mr-1 grid size-10 place-items-center rounded-full border transition-colors"
                type="button"
              >
                <XCircle size={ICON_SIZE} />
              </button>
            </Dialog.Close>
            <Dialog.Title>
              <a
                href="/"
                className="hover:bg-primary-soft/70 flex min-h-11 flex-row items-center rounded-lg px-1 transition-colors"
              >
                <span className="flex items-center pr-2">
                  <img
                    src="/image/logo/prof-cat.svg"
                    alt="サイトアイコン画像"
                    width="124"
                    height="80"
                    className="h-7 w-auto"
                    loading="eager"
                    decoding="async"
                  />
                </span>
                <span className="text-foreground text-xl font-medium tracking-[0.03em]">rixia.dev</span>
              </a>
            </Dialog.Title>
          </div>
          <Dialog.Description asChild>
            <div className="text-foreground-muted p-4">
              <nav aria-label="モバイルナビゲーション">
                <ul className="flex flex-col justify-between gap-2">
                  {pageLinks.map((pageLink) => (
                    <li key={pageLink.url}>
                      <Dialog.Close asChild>
                        <a
                          href={pageLink.url}
                          aria-current={activePath === pageLink.url ? "page" : undefined}
                          className="text-foreground hover:bg-primary-soft aria-[current=page]:bg-primary-soft flex min-h-11 items-center rounded-lg px-3 aria-[current=page]:font-semibold"
                        >
                          <span className="border-primary mr-2 h-5 border-l-2" />
                          <span className="tracking-widest">{pageLink.label}</span>
                        </a>
                      </Dialog.Close>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
