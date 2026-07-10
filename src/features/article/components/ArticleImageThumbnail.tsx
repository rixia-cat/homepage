import Image from "next/image";
import type { ContentImage } from "@/content/model";

type ArticleImageThumbnailProps = {
  title: string;
  leadingImage: ContentImage | null;
};

export default function ArticleImageThumbnail({ title, leadingImage }: ArticleImageThumbnailProps) {
  if (!leadingImage) {
    return <div aria-hidden="true" className="h-full w-full rounded-md bg-surface-muted" />;
  }

  return (
    <div className="relative grid h-full max-h-full min-h-full w-full min-w-full max-w-full rounded-md">
      <Image
        src={leadingImage.url}
        alt={leadingImage.alt || `${title}のサムネイル`}
        quality={85}
        fill
        sizes="20vw"
        className="col-start-1 row-start-1 rounded-md object-cover"
      />
      <div className="absolute top-0 left-0 col-start-1 row-start-1 h-full max-h-full min-h-full w-full max-w-full rounded-md shadow-inner" />
    </div>
  );
}
