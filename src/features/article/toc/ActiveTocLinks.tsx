"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ArticleHeading } from "./headings";

export default function ActiveTocLinks({ headings }: { headings: ArticleHeading[] }) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    const observedHeadings = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((heading): heading is HTMLElement => heading !== null);
    if (observedHeadings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleHeading = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0];
        if (visibleHeading) setActiveId(visibleHeading.target.id);
      },
      { rootMargin: "-80px 0px -65% 0px", threshold: 0 }
    );
    observedHeadings.forEach((heading) => {
      observer.observe(heading);
    });
    return () => observer.disconnect();
  }, [headings]);

  return (
    <ol className="mt-3 space-y-1 text-xs leading-relaxed">
      {headings.map((heading) => (
        <li className={heading.level === 3 ? "ml-4" : ""} key={heading.id}>
          <Link
            aria-current={activeId === heading.id ? "location" : undefined}
            className="block border-primary/0 border-l-2 py-1 pl-2 text-foreground-muted transition-colors hover:text-primary aria-[current=location]:border-primary aria-[current=location]:font-semibold aria-[current=location]:text-primary"
            href={`#${heading.id}`}
          >
            {heading.label}
          </Link>
        </li>
      ))}
    </ol>
  );
}
