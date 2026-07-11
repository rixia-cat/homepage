import type { Scribble } from "@/content/model";
import ScribbleCard from "./components/ScribbleCard";

type ScribbleCardGridViewProps = {
  scribbles: Scribble[];
};

export default function ScribbleListView(props: ScribbleCardGridViewProps) {
  return (
    <div className="mx-auto w-full">
      <div className="mx-auto">
        <div className="columns-1 gap-6 pt-4 min-[1024px]:columns-3 min-[640px]:columns-2">
          {props.scribbles.map((scribble) => (
            <ScribbleCard key={scribble.id} scribble={scribble} />
          ))}
        </div>
      </div>
    </div>
  );
}
