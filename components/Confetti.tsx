"use client";

import { useEffect, useState } from "react";

const COLORS = ["#f43f5e", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#eab308", "#ec4899"];
const PIECE_COUNT = 90;
const DURATION_MS = 3200;

type Piece = {
  left: number;
  delay: number;
  duration: number;
  color: string;
  size: number;
};

/**
 * A one-shot confetti burst. Re-fires whenever `fire` changes to a new non-zero
 * value (a nonce). Pure CSS animation — no dependencies. Cleans itself up.
 */
function makePieces(): Piece[] {
  return Array.from({ length: PIECE_COUNT }, () => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 2.2 + Math.random() * 1.2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    size: 0.7 + Math.random() * 0.8,
  }));
}

export function Confetti({ fire }: { fire: number }) {
  // null = not showing. A fresh random layout is made each time it fires.
  const [pieces, setPieces] = useState<Piece[] | null>(null);

  useEffect(() => {
    if (fire === 0) return;
    // Start on the next frame so randomness never runs during render.
    const frame = window.requestAnimationFrame(() => setPieces(makePieces()));
    const timeout = window.setTimeout(() => setPieces(null), DURATION_MS);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [fire]);

  if (!pieces) return null;

  return (
    <div className="fixed inset-0 z-[80] pointer-events-none overflow-hidden" aria-hidden>
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            backgroundColor: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `scale(${p.size})`,
          }}
        />
      ))}
    </div>
  );
}
