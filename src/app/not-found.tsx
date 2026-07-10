import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[50vh] w-full max-w-5xl flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-foreground-muted text-sm">404</p>
      <h1 className="font-bold text-3xl text-foreground">探しているページは見つかりませんでした</h1>
      <p className="text-foreground-muted">URLをご確認いただくか、ホームからお探しください。</p>
      <Link className="rounded-md border border-primary px-4 py-2 text-primary hover:bg-primary-soft" href="/">
        ホームへ戻る
      </Link>
    </main>
  );
}
