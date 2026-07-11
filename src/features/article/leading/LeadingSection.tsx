import Image from "next/image";

type LeadingSectionProps = {
  leadingImageUrl: string;
  leadingImageAlt?: string;
  title: string;
  description: string;
};

export default function LeadingSection({ leadingImageUrl, leadingImageAlt, title, description }: LeadingSectionProps) {
  const isSvg = leadingImageUrl.endsWith(".svg");

  return (
    <header className="grid overflow-hidden rounded-2xl border border-border/80 bg-surface/70 shadow-sm sm:grid-cols-[minmax(0,1fr)_14rem]">
      <div className="flex min-w-0 flex-col justify-center px-5 py-7 sm:px-7 sm:py-9">
        <h1 className="font-semibold text-2xl text-foreground text-wrap-pretty leading-tight tracking-tight sm:text-3xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-foreground-muted text-sm leading-relaxed sm:text-base">{description}</p>
      </div>

      {leadingImageUrl && (
        <div className="relative order-first h-40 overflow-hidden border-border/60 border-b bg-surface-muted sm:order-last sm:h-auto sm:min-h-52 sm:border-b-0 sm:border-l">
          <Image
            src={leadingImageUrl}
            fill
            className={isSvg ? "object-contain p-7" : "object-cover"}
            alt={leadingImageAlt || `${title}のイメージ画像`}
            priority={true}
            loading="eager"
            sizes="(max-width: 640px) 100vw, 14rem"
          />
        </div>
      )}
    </header>
  );
}
