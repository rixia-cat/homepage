import Image from "next/image";
import type { ContentImage } from "@/content/model";

type ArticleImageThumbnailProps = {
  title: string;
  leadingImage: ContentImage | null;
};

export default function ArticleImageThumbnail({ title, leadingImage }: ArticleImageThumbnailProps) {
  if (!leadingImage) {
    return (
      <div aria-hidden="true" className="grid h-full w-full place-items-center bg-surface-muted text-foreground-subtle">
        <span className="font-monospace text-xs tracking-[0.18em]">rixia.dev</span>
      </div>
    );
  }

  const isSvg = leadingImage.url.endsWith(".svg");

  return (
    <div className="relative grid h-full max-h-full min-h-full w-full min-w-full max-w-full overflow-hidden">
      <Image
        src={leadingImage.url}
        alt={leadingImage.alt || `${title}のサムネイル`}
        quality={85}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 22rem"
        className={`${isSvg ? "object-contain p-5" : "object-cover"} col-start-1 row-start-1 transition-transform duration-300 group-hover:scale-[1.02]`}
      />
      <div className="absolute inset-0 bg-black/3" />
    </div>
  );
}
