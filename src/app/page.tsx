import { Book, CaretCircleDoubleRight, Note } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { contentRepository } from "@/content";
import RecentArticleSingleLineListView from "@/features/article/recent-list/components/RecentArticleSingleLineListView";
import NeofetchLikeProfile from "@/features/profile/components/NeofetchLikeProfile";
import ScribbleFeedList from "@/features/scribble/ScribbleFeedList";
import { nunito } from "@/util/font";

const leadingPrefixText = "I'm ";
const leadingNameText = "rixia";
const leadingSuffixText = ".";
export default async function Home() {
  const scribbles = (await contentRepository.listScribbles()).slice(0, 2);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 md:px-6 md:py-12">
      <h1 className={`text-wrap-pretty tracking-[0.08em] ${nunito.className}`}>
        <span className="text-3xl text-foreground-muted sm:text-4xl">{leadingPrefixText}</span>
        <span className="font-semibold text-3xl text-primary sm:text-4xl">{leadingNameText}</span>
        <span className="text-3xl text-foreground-muted sm:text-4xl">{leadingSuffixText}</span>
      </h1>

      <section className="mt-7" aria-label="プロフィール">
        <NeofetchLikeProfile />

        <div className="mt-3 flex flex-row justify-start">
          <Link
            href="/about"
            className="group -ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-medium text-primary text-sm transition-colors hover:bg-primary-soft/80 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
          >
            <CaretCircleDoubleRight className="transition-transform group-hover:translate-x-0.5" size="1.25rem" />
            <span>詳しいプロフィールへ</span>
          </Link>
        </div>
      </section>

      <div className="mt-14 grid w-full gap-6 md:grid-cols-[3fr_2fr]">
        <section className="min-w-0">
          <div className="flex items-center justify-between gap-4">
            <h2 className="flex items-center gap-3 font-semibold text-2xl text-foreground">
              <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                <Book aria-hidden="true" size="1.35rem" />
              </span>
              <span className="tracking-[0.04em]">blog</span>
            </h2>

            <Link
              href="/blog"
              className="group -mr-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-medium text-primary text-sm transition-colors hover:bg-primary-soft/80 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              <span>記事一覧へ</span>
              <CaretCircleDoubleRight className="transition-transform group-hover:translate-x-0.5" size="1.25rem" />
            </Link>
          </div>

          <div className="mt-4 max-h-96 overflow-y-auto rounded-xl border border-border/80 bg-surface/70 shadow-sm">
            <RecentArticleSingleLineListView />
          </div>
        </section>

        <section className="min-w-0">
          <div className="flex items-center justify-between gap-4">
            <h2 className="flex items-center gap-3 font-semibold text-2xl text-foreground">
              <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                <Note aria-hidden="true" size="1.35rem" />
              </span>
              <span className="tracking-[0.04em]">scribble</span>
            </h2>

            <Link
              href="/scribble"
              className="group -mr-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-medium text-primary text-sm transition-colors hover:bg-primary-soft/80 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              <span>メモ一覧へ</span>
              <CaretCircleDoubleRight className="transition-transform group-hover:translate-x-0.5" size="1.25rem" />
            </Link>
          </div>

          <div className="mt-4 max-h-96 overflow-y-auto rounded-xl border border-border/80 bg-surface/70 shadow-sm">
            <ScribbleFeedList scribbles={scribbles} />
          </div>
        </section>
      </div>
    </main>
  );
}
