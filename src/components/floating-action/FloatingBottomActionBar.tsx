"use client";

import { ArrowUp } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

export function progressFor(scrollTop: number, scrollHeight: number, viewportHeight: number) {
  const range = scrollHeight - viewportHeight;
  return range > 0 ? Math.max(0, Math.min(100, (scrollTop / range) * 100)) : 0;
}

export default function FloatingBottomActionBar() {
  const [progress, setProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const update = () => {
      setProgress(progressFor(window.scrollY, document.documentElement.scrollHeight, window.innerHeight));
      setShowBackToTop(window.scrollY > 480);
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
      <div aria-hidden="true" className="fixed top-14 right-0 left-0 z-floating-action h-0.5 bg-transparent">
        <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
      </div>
      {showBackToTop && (
        <button
          aria-label="ページの先頭へ戻る"
          className="fixed right-4 bottom-4 z-floating-action grid size-11 place-items-center rounded-full border border-border-strong bg-surface-raised text-primary shadow-card hover:bg-primary-soft"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          type="button"
        >
          <ArrowUp aria-hidden="true" size="1.25rem" />
        </button>
      )}
    </>
  );
}
