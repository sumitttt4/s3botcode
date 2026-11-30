import { pixelBot } from "@t3tools/shared/pixelBot";

const ICONS = {
  mark: [
    "....#....",
    "....#....",
    "..#####..",
    ".##.#.##.",
    ".#######.",
    ".#######.",
    "..#####..",
    "..#####..",
    ".........",
  ],
  spark: [
    "....#....",
    "....#....",
    "..#.#.#..",
    "...###...",
    "#########",
    "...###...",
    "..#.#.#..",
    "....#....",
    "....#....",
  ],
  clock: [
    "..#####..",
    ".#.....#.",
    "#...#...#",
    "#...#...#",
    "#...###.#",
    "#.......#",
    "#.......#",
    ".#.....#.",
    "..#####..",
  ],
  play: [
    ".........",
    ".##......",
    ".####....",
    ".######..",
    ".#######.",
    ".######..",
    ".####....",
    ".##......",
    ".........",
  ],
  hand: [
    ".........",
    "......#..",
    "......##.",
    "#########",
    "#########",
    "......##.",
    "......#..",
    ".........",
    ".........",
  ],
  check: [
    ".........",
    ".........",
    "........#",
    ".......##",
    "#.....##.",
    "##...##..",
    ".##.##...",
    "..###....",
    "...#.....",
  ],
  lock: [
    "...###...",
    "..#...#..",
    "..#...#..",
    ".#######.",
    ".#######.",
    ".###.###.",
    ".###.###.",
    ".#######.",
    ".#######.",
  ],
  download: [
    "....#....",
    "....#....",
    "....#....",
    "..#.#.#..",
    "...###...",
    "....#....",
    ".........",
    ".#######.",
    ".........",
  ],
} as const;

export type IconName = keyof typeof ICONS;

function cellsPath(cells: ReadonlyArray<ReadonlyArray<boolean>>) {
  return cells.flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : ""))).join("");
}

function Grid({ d, className }: { d: string; className?: string }) {
  return (
    <svg aria-hidden className={className} viewBox="0 0 9 9" shapeRendering="crispEdges">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

export function PixelIcon({ name, className }: { name: IconName; className?: string }) {
  const cells = ICONS[name].map((row) => [...row].map((cell) => cell === "#"));
  return <Grid d={cellsPath(cells)} className={className} />;
}

/** A bot's face exactly as the app draws it: generated from its name. */
export function BotFace({ name, className }: { name: string; className?: string }) {
  return <Grid d={cellsPath(pixelBot(name).cells)} className={className} />;
}
