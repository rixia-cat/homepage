"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { leadingPageLinks } from "../consts/leading-pages";

export default function LeadingPageLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex flex-row justify-between gap-4">
      {leadingPageLinks.map((pageLink) => (
        <li key={pageLink.url}>
          <Link
            href={pageLink.url}
            aria-current={pathname === pageLink.url ? "page" : undefined}
            className="group flex min-h-11 items-center rounded-lg px-3 text-foreground transition-colors hover:bg-primary-soft hover:underline aria-[current=page]:bg-primary-soft aria-[current=page]:font-semibold"
          >
            <span className="mr-2 h-5 border-primary border-l-2" />
            <span className="tracking-widest">{pageLink.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
