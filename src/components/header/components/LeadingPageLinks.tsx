"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { leadingPageLinks } from "../consts/leading-pages";

export default function LeadingPageLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex flex-row items-center gap-1">
      {leadingPageLinks.map((pageLink) => (
        <li key={pageLink.url}>
          <Link
            href={pageLink.url}
            aria-current={pathname === pageLink.url ? "page" : undefined}
            className="relative flex min-h-10 items-center rounded-lg px-3 text-foreground-muted text-sm tracking-[0.08em] transition-colors after:absolute after:right-3 after:bottom-1 after:left-3 after:h-px after:origin-center after:scale-x-0 after:bg-primary after:transition-transform hover:bg-primary-soft/70 hover:text-foreground aria-[current=page]:bg-primary-soft aria-[current=page]:font-semibold aria-[current=page]:text-primary aria-[current=page]:after:scale-x-100"
          >
            <span>{pageLink.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
