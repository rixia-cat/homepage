import { Note } from "@phosphor-icons/react/dist/ssr";
import type { Metadata, ResolvingMetadata } from "next/types";
import PageHeading from "@/components/page/PageHeading";
import { contentRepository } from "@/content";
import ProfileCard from "@/features/profile/components/ProfileCard";
import ScribbleListView from "@/features/scribble/ScribbleCardGridView";

// biome-ignore lint/correctness/noEmptyPattern: Next.js passes no route parameters for this page.
export async function generateMetadata({}, parent: ResolvingMetadata): Promise<Metadata> {
  const parentMetadata = await parent;
  return {
    title: "scribble - rixia.dev",
    description: "とりとめのないメモ・雑記",
    openGraph: {
      ...parentMetadata.openGraph,
      title: "scribble - rixia.dev",
      description: "とりとめのないメモ・雑記",
      type: "website",
      url: "https://rixia.dev/scribble",
    },
  };
}

export default async function ScribblePage() {
  const scribbles = await contentRepository.listScribbles();
  return (
    <div className="mx-auto flex w-full max-w-5xl gap-8 px-4 py-8 md:px-6 md:py-12">
      <main className="min-w-0 grow">
        <PageHeading title="Scribbles" description="とりとめのないメモ・雑記" icon={<Note size="1.35rem" />} />

        <ScribbleListView scribbles={scribbles} />
      </main>
      <aside className="hidden w-64 shrink-0 flex-col gap-y-4 pt-[7.75rem] lg:flex">
        <ProfileCard />
      </aside>
    </div>
  );
}
