"use client";

import { CaretDoubleUp } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

export function progressFor(scrollTop: number, scrollHeight: number, viewportHeight: number) {
  const range = scrollHeight - viewportHeight;
  return range > 0 ? Math.max(0, Math.min(100, (scrollTop / range) * 100)) : 0;
}

export function shouldShowBackToTop(scrollTop: number) {
  return scrollTop > 0;
}

export default function FloatingBottomActionBar() {
  const [progress, setProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const update = () => {
      setProgress(progressFor(window.scrollY, document.documentElement.scrollHeight, window.innerHeight));
      setShowBackToTop(shouldShowBackToTop(window.scrollY));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      {showBackToTop && (
        <button
          aria-label="ページの先頭へ戻る"
          className="group fixed right-4 bottom-4 z-floating-action grid size-11 place-items-center rounded-full bg-surface-raised/60 text-foreground-muted opacity-90 shadow-sm backdrop-blur-lg transition-[background-color,color,box-shadow,opacity] hover:bg-surface-raised hover:text-primary hover:opacity-100 hover:shadow-[0_8px_24px_rgb(8_29_44/16%)] focus-visible:bg-surface-raised focus-visible:text-primary focus-visible:shadow-[0_8px_24px_rgb(8_29_44/16%)]"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="-rotate-90 pointer-events-none absolute inset-0 size-full"
            viewBox="0 0 44 44"
          >
            <circle className="stroke-border" cx="22" cy="22" r="21" fill="none" strokeWidth="1.5" />
            <circle
              cx="22"
              cy="22"
              r="21"
              fill="none"
              pathLength="100"
              className="stroke-primary transition-colors group-hover:stroke-primary-hover"
              strokeDasharray="100"
              strokeDashoffset={100 - progress}
              strokeLinecap="round"
              strokeWidth="1.5"
            />
          </svg>
          <CaretDoubleUp aria-hidden="true" className="relative" size="1.15rem" />
        </button>
      )}
    </>
  );
}
