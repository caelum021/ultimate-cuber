import { scrambledCube, type Color, type Face } from "@/lib/cube";
import type { Puzzle } from "@/lib/solves";

// Standard Western cube colours. White is very slightly off-white so it stays
// visible on a white page background.
const COLORS: Record<Color, string> = {
  W: "#f6f6f4",
  Y: "#ffd500",
  G: "#009b48",
  B: "#0046ad",
  O: "#ff5800",
  R: "#d40000",
};

const CELL = 16; // sticker size
const GAP = 1.5; // gap between stickers
const PITCH = CELL + GAP;
const FACE_GAP = 4;
const PAD = 4;

// Unfolded "cross" layout — column/row of each face:
//        [U]
//    [L] [F] [R] [B]
//        [D]
const LAYOUT: Record<Face, { col: number; row: number }> = {
  U: { col: 1, row: 0 },
  L: { col: 0, row: 1 },
  F: { col: 1, row: 1 },
  R: { col: 2, row: 1 },
  B: { col: 3, row: 1 },
  D: { col: 1, row: 2 },
};

// A 2x2 behaves exactly like the corners of a 3x3, so we simulate a 3x3 and
// only draw its corner stickers.
const CORNERS = [0, 2, 6, 8];

function FaceGrid({ x, y, n, stickers }: { x: number; y: number; n: number; stickers: Color[] }) {
  const face = CELL * n + GAP * (n - 1);
  return (
    <g>
      {/* cube-body backing so the stickers read as one piece */}
      <rect x={x - 1.5} y={y - 1.5} width={face + 3} height={face + 3} rx={3} fill="#1b1b1b" />
      {stickers.map((c, i) => {
        const r = Math.floor(i / n);
        const col = i % n;
        return (
          <rect
            key={i}
            x={x + col * PITCH}
            y={y + r * PITCH}
            width={CELL}
            height={CELL}
            rx={2}
            fill={COLORS[c]}
            stroke="#1b1b1b"
            strokeWidth={0.5}
          />
        );
      })}
    </g>
  );
}

/** Colour-accurate unfolded net of the cube after a scramble (white top, green front). */
export function ScrambleNet({
  scramble,
  puzzle = "333",
  size,
}: {
  scramble: string;
  puzzle?: Puzzle;
  size?: number;
}) {
  if (!scramble.trim()) return null;
  const cube = scrambledCube(scramble);
  const faces = Object.keys(LAYOUT) as Face[];
  const n = puzzle === "222" ? 2 : 3;
  const face = CELL * n + GAP * (n - 1);
  const step = face + FACE_GAP; // top-left to top-left of adjacent faces
  const width = PAD * 2 + step * 3 + face; // 4 faces wide (L F R B)
  const height = PAD * 2 + step * 2 + face; // 3 faces tall (U, mid, D)
  size ??= puzzle === "222" ? 150 : 210;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={size}
      style={{ width: size, maxWidth: "100%", height: "auto" }}
      role="img"
      aria-label="Scramble preview as an unfolded cube net"
    >
      {faces.map((f) => {
        const { col, row } = LAYOUT[f];
        const stickers = n === 2 ? CORNERS.map((i) => cube[f][i]) : cube[f];
        return <FaceGrid key={f} x={PAD + col * step} y={PAD + row * step} n={n} stickers={stickers} />;
      })}
    </svg>
  );
}
