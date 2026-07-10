"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-[50vh] w-full max-w-5xl flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-bold text-3xl text-foreground">ページを表示できませんでした</h1>
      <p className="text-foreground-muted">時間をおいて、もう一度お試しください。</p>
      <button
        className="rounded-md border border-primary px-4 py-2 text-primary hover:bg-primary-soft"
        onClick={reset}
        type="button"
      >
        再読み込み
      </button>
    </main>
  );
}
