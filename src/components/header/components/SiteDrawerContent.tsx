"use client";
import { XCircle } from "@phosphor-icons/react/dist/ssr/XCircle";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SiteLogoLink from "@/components/logo/SiteLogoLink";
import { type LeadingPageLink, leadingPageLinks } from "../consts/leading-pages";

const ICONSIZE = 24;

const pageLinks: LeadingPageLink[] = [
  {
    label: "home",
    url: "/",
    description: "ホーム",
  },
  ...leadingPageLinks,
];

export default function SiteDrawerContent() {
  const pathname = usePathname();
  return (
    <Dialog.Content className="fixed z-drawer h-full w-80 max-w-[calc(100%-2rem)] border-border border-r bg-surface/80 shadow-overlay backdrop-blur-md">
      <div className="flex h-14 w-full items-center px-4">
        <Dialog.Close asChild>
          <button
            aria-label="サイドドロワーを閉じる"
            className="mr-1 grid size-10 place-items-center rounded-full border border-border-strong/70 text-foreground-muted transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
            type="button"
          >
            <XCircle size={ICONSIZE} />
          </button>
        </Dialog.Close>
        <Dialog.Title>
          <SiteLogoLink />
        </Dialog.Title>
      </div>
      <Dialog.Description asChild>
        <div className="p-4 text-foreground-muted">
          <nav aria-label="モバイルナビゲーション">
            <ul className="flex flex-col justify-between gap-2">
              {pageLinks.map((pageLink) => (
                <li key={pageLink.url}>
                  <Dialog.Close asChild>
                    <Link
                      href={pageLink.url}
                      aria-current={pathname === pageLink.url ? "page" : undefined}
                      className="flex min-h-11 items-center rounded-lg px-3 text-foreground hover:bg-primary-soft aria-[current=page]:bg-primary-soft aria-[current=page]:font-semibold"
                    >
                      <span className="mr-2 h-5 border-primary border-l-2" />
                      <span className="tracking-widest">{pageLink.label}</span>
                    </Link>
                  </Dialog.Close>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Dialog.Description>
    </Dialog.Content>
  );
}
