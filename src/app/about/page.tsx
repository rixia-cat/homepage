import { GameController, ListStar, MusicNote, ShootingStar, UserCircle } from "@phosphor-icons/react/dist/ssr";
import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import LabelChip from "@/components/chip/LabelChip";
import { interests, likeGames, likesArtists } from "@/features/profile/consts/profile";
import { urbanist } from "@/util/font";

// biome-ignore lint/correctness/noEmptyPattern: Next.js passes no route parameters for this page.
export async function generateMetadata({}, parent: ResolvingMetadata): Promise<Metadata> {
  const parentMetadata = await parent;
  return {
    title: "about - rixia.dev",
    description: "プロフィールとサイトについて",
    openGraph: {
      ...parentMetadata.openGraph,
      title: "about - rixia.dev",
      description: "プロフィールとサイトについて",
      type: "website",
      url: "https://rixia.dev/about",
    },
  };
}

export default function About() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col px-4 py-8 md:px-6 md:py-12">
      <header className="grid items-center gap-6 rounded-2xl border border-border/70 bg-surface/55 px-6 py-7 shadow-sm sm:px-8 sm:py-8 min-[560px]:grid-cols-[minmax(0,1fr)_10rem]">
        <div>
          <h1
            className={`flex items-center gap-1.5 font-semibold text-2xl tracking-[0.1em] sm:text-3xl ${urbanist.className}`}
          >
            <span className="rounded-lg border border-primary bg-primary px-3.5 py-2 text-white shadow-sm dark:text-background">
              ABOUT
            </span>
            <span className="rounded-lg border border-border-strong/80 bg-surface-raised/75 px-3.5 py-2 text-foreground-muted shadow-sm">
              ME
            </span>
          </h1>
          <div className="mt-5 max-w-2xl space-y-2 text-foreground-muted text-sm leading-7 sm:text-base sm:leading-8">
            <p>
              試した技術やTipsなどプログラミング寄りのことから日常的な雑記まで、ごった煮で書いていきたいと思います。
            </p>
            <p>
              ポートフォリオ・サンドボックスも兼ねており、デザインやUI/UXの改善にも挑戦していくような場にしたいです。
            </p>
          </div>
        </div>

        <div className="mx-auto flex size-32 flex-col items-center justify-center rounded-full border border-border/50 bg-background/60 p-5 min-[560px]:size-40 min-[560px]:p-6">
          <Image
            src="/image/profile/rixia.svg"
            alt="プロフィール画像"
            width={96}
            height={101}
            priority={true}
            loading="eager"
            className="h-full w-auto"
          />
        </div>
      </header>

      <section className="mt-12">
        <h2 className="mb-4 flex flex-row flex-nowrap items-center text-foreground">
          <UserCircle size="1.6rem" className="mr-2.5 text-primary" />
          <span className="font-semibold text-lg">プロフィール</span>
          <span aria-hidden="true" className="ml-4 h-px flex-1 bg-border/70" />
        </h2>
        <div className="flex flex-col gap-y-2 rounded-xl border border-border/70 bg-surface/60 px-6 py-5 text-base leading-7 shadow-sm">
          <p>rixia (りーしゃ）です。</p>
          <p>フロントエンド・モバイルアプリが好き・得意なエンジニアです。</p>
        </div>

        <h2 className="mt-12 mb-4 flex flex-row flex-nowrap items-center text-foreground">
          <ShootingStar size="1.6rem" className="mr-2.5 text-primary" />
          <span className="font-semibold text-lg">好き・興味のある分野</span>
          <span aria-hidden="true" className="ml-4 h-px flex-1 bg-border/70" />
        </h2>
        <div className="grid items-start gap-3 md:grid-cols-2">
          <div className="flex h-fit flex-col rounded-xl border border-border/70 bg-surface/60 p-5 shadow-sm md:col-span-2">
            <h4 className="mb-1 flex flex-row items-center text-blueblack dark:text-blueblack-dark">
              <ListStar size="1.5rem" className="mr-2 text-primary" />
              <span className="font-semibold text-base">ざっくり一覧</span>
            </h4>
            <div className="mt-2 px-1">
              <div className="flex flex-row flex-wrap gap-x-1 gap-y-2 px-1 py-2">
                {interests.map((item) => {
                  return <LabelChip key={item} label={item} />;
                })}
              </div>
            </div>
          </div>

          <div className="flex h-fit flex-col rounded-xl border border-border/70 bg-surface/60 p-5 shadow-sm">
            <h4 className="mb-1 flex flex-row items-center text-blueblack dark:text-blueblack-dark">
              <GameController size="1.5rem" className="mr-2 text-primary" />
              <span className="font-semibold text-base">ゲーム</span>
            </h4>
            <div className="mt-2 px-1">
              <div className="flex flex-row flex-wrap gap-x-1 gap-y-2 px-1 py-2">
                {likeGames.map((item) => {
                  return <LabelChip key={item} label={item} />;
                })}
              </div>
            </div>
          </div>

          <div className="flex h-fit flex-col rounded-xl border border-border/70 bg-surface/60 p-5 shadow-sm">
            <h4 className="mb-1 flex flex-row items-center text-blueblack dark:text-blueblack-dark">
              <MusicNote size="1.5rem" className="mr-2 text-primary" />
              <span className="font-semibold text-base">音楽アーティスト/グループ等 (敬称略)</span>
            </h4>
            <div className="mt-2 px-1">
              <div className="flex flex-row flex-wrap gap-x-1 gap-y-2 px-1 py-2">
                {likesArtists.map((item) => {
                  return <LabelChip key={item} label={item} />;
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
