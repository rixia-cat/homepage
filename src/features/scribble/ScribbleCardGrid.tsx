import type { Scribble } from "@/content/model";
import ScribbleCard from "@/features/scribble/components/ScribbleCard";

type ScribbleCardGridProps = {
  scribbles: Scribble[];
};

export default function ScribbleCardGrid({ scribbles }: ScribbleCardGridProps) {
  return (
    <div className="mx-auto w-full">
      <div className="mx-auto">
        <div className="columns-1 gap-6 pt-4 min-[640px]:columns-2">
          {scribbles.map((scribble) => (
            <ScribbleCard key={scribble.id} scribble={scribble} />
          ))}
        </div>
      </div>
    </div>
  );
}
