import { stableColorIndex } from "@/features/scribble/utils/color";

const tapeColorClassPairs = [
  { default: "before:bg-blue-800/25", dark: "dark:before:bg-blue-500/25" },
  { default: "before:bg-green-800/25", dark: "dark:before:bg-green-500/25" },
  { default: "before:bg-yellow-800/25", dark: "dark:before:bg-yellow-500/25" },
  { default: "before:bg-red-800/25", dark: "dark:before:bg-red-500/25" },
  { default: "before:bg-indigo-800/25", dark: "dark:before:bg-indigo-500/25" },
  { default: "before:bg-pink-800/25", dark: "dark:before:bg-pink-500/25" },
  { default: "before:bg-purple-800/25", dark: "dark:before:bg-purple-500/25" },
  { default: "before:bg-gray-800/25", dark: "dark:before:bg-gray-500/25" },
  { default: "before:bg-orange-800/25", dark: "dark:before:bg-orange-500/25" },
];

const paperColorClassPairs = [
  {
    default: "bg-yellow-100/45",
    dark: "dark:bg-slate-900/50",
    dialog: "bg-yellow-100/75",
    dialogDark: "dark:bg-slate-900/60",
  },
  {
    default: "bg-green-100/45",
    dark: "dark:bg-slate-900/50",
    dialog: "bg-green-100/75",
    dialogDark: "dark:bg-slate-900/60",
  },
  {
    default: "bg-blue-100/45",
    dark: "dark:bg-slate-900/50",
    dialog: "bg-blue-100/75",
    dialogDark: "dark:bg-slate-900/60",
  },
  {
    default: "bg-red-100/45",
    dark: "dark:bg-slate-900/50",
    dialog: "bg-red-100/75",
    dialogDark: "dark:bg-slate-900/60",
  },
  {
    default: "bg-indigo-100/45",
    dark: "dark:bg-slate-900/50",
    dialog: "bg-indigo-100/75",
    dialogDark: "dark:bg-slate-900/60",
  },
  {
    default: "bg-pink-100/45",
    dark: "dark:bg-slate-900/50",
    dialog: "bg-pink-100/75",
    dialogDark: "dark:bg-slate-900/60",
  },
  {
    default: "bg-purple-100/45",
    dark: "dark:bg-slate-900/50",
    dialog: "bg-purple-100/75",
    dialogDark: "dark:bg-slate-900/60",
  },
  {
    default: "bg-gray-100/45",
    dark: "dark:bg-slate-900/50",
    dialog: "bg-gray-100/75",
    dialogDark: "dark:bg-slate-900/60",
  },
  {
    default: "bg-orange-100/45",
    dark: "dark:bg-slate-900/50",
    dialog: "bg-orange-100/75",
    dialogDark: "dark:bg-slate-900/60",
  },
];

export const scribbleTapeShapeClass =
  "before:pointer-events-none before:absolute before:left-1/3 before:z-10 before:h-8 before:w-[25%] before:max-w-36 before:rotate-3 before:backdrop-blur-[1px] before:[clip-path:polygon(0_0,100%_0,98%_20%,100%_40%,98%_60%,100%_80%,98%_100%,2%_100%,0_80%,2%_60%,0_40%,2%_20%,0_0)]";

export function getScribbleVisualClasses(id: string) {
  const tapeColorPair = tapeColorClassPairs[stableColorIndex(id, tapeColorClassPairs.length)];
  const paperColorPair = paperColorClassPairs[stableColorIndex(`${id}:paper`, paperColorClassPairs.length)];

  return {
    card: `${tapeColorPair.default} ${tapeColorPair.dark} ${paperColorPair.default} ${paperColorPair.dark}`,
    dialog: `${tapeColorPair.default} ${tapeColorPair.dark} ${paperColorPair.dialog} ${paperColorPair.dialogDark}`,
    tape: `${tapeColorPair.default} ${tapeColorPair.dark}`,
  };
}
