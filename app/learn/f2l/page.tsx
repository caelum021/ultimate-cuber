import type { Metadata } from "next";
import Link from "next/link";
import { f2lBeginnerGroups, f2lGroups } from "@/lib/learn";
import { AlgGroups } from "@/components/learn/AlgGroups";

export const metadata: Metadata = {
  title: "F2L — beginner and all 41 algorithms",
  description:
    "Beginner F2L algorithms and the complete set of 41 F2L (First Two Layers) cases — pair a corner with its edge and insert them together, the second stage of CFOP.",
};

export default function F2lPage() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 py-10 flex flex-col gap-8">
      <header>
        <Link href="/learn" className="text-sm text-muted hover:text-foreground transition">
          ← Back to learning hub
        </Link>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">F2L · beginner and all 41 algorithms</h1>
        <p className="mt-3 text-muted leading-relaxed">
          F2L (First Two Layers) pairs each white corner with its matching edge and inserts them
          together. Every algorithm here solves the front-right slot; for other slots, turn the
          cube or mirror the moves. Start with the beginner cases, then learn the rest a group at
          a time. If the corner and edge aren&apos;t in the same layer, pair them up intuitively instead of
          reaching for an algorithm.
        </p>
        <nav className="mt-4 flex gap-4 text-sm">
          <a href="#beginner" className="underline text-muted hover:text-foreground">Beginner F2L</a>
          <a href="#all" className="underline text-muted hover:text-foreground">All 41 cases</a>
        </nav>
      </header>

      <section id="beginner" className="flex flex-col gap-4 scroll-mt-20">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Beginner F2L</h2>
          <p className="mt-1 text-sm text-muted">
            Ten easy cases that show the main ideas: join the pair above the empty slot, and take
            a stuck piece out before you insert it.
          </p>
        </div>
        <AlgGroups groups={f2lBeginnerGroups} stage="f2l" idPrefix="beginner-" />
      </section>

      <section id="all" className="flex flex-col gap-4 border-t border-border pt-8 scroll-mt-20">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">All 41 F2L cases</h2>
          <p className="mt-1 text-sm text-muted">
            Grouped by where the corner and edge are. The diagrams show the cube from the front
            right; grey stickers don&apos;t matter for the case.
          </p>
        </div>
        <AlgGroups groups={f2lGroups} stage="f2l" />
      </section>

      <p className="text-xs text-muted border-t border-border pt-6">
        <Link href="/learn/notation" className="underline hover:text-foreground">Notation</Link>: <span className="font-mono">R U F</span> = clockwise, <span className="font-mono">R&apos;</span>{" "}
        = counter-clockwise, <span className="font-mono">R2</span> = 180°; lowercase{" "}
        <span className="font-mono">r</span> is a wide move. Algorithms adapted from{" "}
        <a
          href="https://cubingapp.com/algorithms/F2L/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground"
        >
          CubingApp
        </a>
        ; several valid algorithms may exist per case.
      </p>
    </div>
  );
}
