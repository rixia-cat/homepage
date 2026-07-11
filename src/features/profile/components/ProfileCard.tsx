import { CaretCircleDoubleRight, UserCircle } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { interests, leadingJobDescription, name, profileLinks } from "@/features/profile/consts/profile";

type ProfileCardProps = {
  isCompact?: boolean;
};

export default function ProfileCard({ isCompact = false }: ProfileCardProps) {
  return (
    <section className="rounded-xl border border-border/80 bg-surface/65 p-4 shadow-sm">
      <Link href="/about" className="group flex min-h-11 items-center gap-2 border-border/70 border-b pb-3">
        <span className="grid size-8 place-items-center rounded-lg bg-primary-soft text-primary">
          <UserCircle aria-hidden="true" size="1.3rem" />
        </span>
        <span className="font-semibold text-foreground text-lg transition-colors group-hover:text-primary">
          プロフィール
        </span>
      </Link>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-background/70 p-3">
          <Image
            src="/image/profile/rixia.svg"
            alt="rixiaのプロフィール画像"
            width={90}
            height={90}
            priority={true}
            loading="eager"
            className="h-full w-auto"
          />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-foreground text-lg">{name}</p>
          <p className="mt-0.5 text-foreground-muted text-xs leading-relaxed">{leadingJobDescription}</p>
        </div>
      </div>

      {!isCompact && (
        <>
          <div className="mt-4 flex gap-2 border-border/60 border-b pb-4">
            {profileLinks.map((link) => {
              return (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  title={link.title}
                  aria-label={link.title}
                  className="grid size-9 place-items-center rounded-lg border border-border-strong/70 text-foreground-muted transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
                  rel="noreferrer"
                >
                  <link.icon aria-hidden="true" size="1.2rem" />
                </a>
              );
            })}
          </div>

          <div className="mt-4">
            <p className="mb-2 font-medium text-foreground-muted text-xs">好き・興味のある分野</p>
            <div className="flex flex-wrap gap-1.5">
              {interests.map((interestItem) => {
                return (
                  <span key={interestItem} className="rounded-full bg-primary-soft px-2 py-1 text-foreground text-xs">
                    {interestItem}
                  </span>
                );
              })}
            </div>
          </div>
        </>
      )}

      <Link
        href="/about"
        className="group -mx-2 mt-4 inline-flex min-h-10 items-center gap-1 rounded-lg px-2 font-medium text-primary text-sm transition-colors hover:bg-primary-soft/80 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
      >
        <CaretCircleDoubleRight
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-0.5"
          size="1.2rem"
        />
        <span>詳しく見る</span>
      </Link>
    </section>
  );
}
