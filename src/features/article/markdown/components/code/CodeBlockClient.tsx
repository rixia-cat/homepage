"use client";

import { Check, Copy } from "@phosphor-icons/react";
import { useState } from "react";
import styles from "./CodeBlock.module.css";

type CodeBlockClientProps = {
  html: string;
  language: string;
  source: string;
};

export default function CodeBlockClient({ html, language, source }: CodeBlockClientProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(source);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1_800);
  };

  return (
    <div className={styles.codeBlockContainer}>
      <div className="flex min-h-10 items-center justify-between rounded-t-xl border border-border/80 bg-surface-muted/80 px-3 text-foreground-muted text-xs">
        <span className="font-monospace tracking-wide">{language}</span>
        <button
          aria-label="コードをコピー"
          className="my-0.5 mr-1 inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 text-primary transition-colors hover:bg-primary-soft"
          onClick={copy}
          type="button"
        >
          {copied ? <Check aria-hidden="true" size="1rem" /> : <Copy aria-hidden="true" size="1rem" />}
          <span>{copied ? "コピーしました" : "コピー"}</span>
        </button>
      </div>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki returns trusted highlighted HTML from article source. */}
      <div className={styles.highlightedCode} dangerouslySetInnerHTML={{ __html: html }} />
      <span aria-live="polite" className="sr-only">
        {copied ? "コードをコピーしました" : ""}
      </span>
    </div>
  );
}
