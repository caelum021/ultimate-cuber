import type { AlgGroup } from "@/lib/learn";
import type { CaseStage } from "@/lib/caseImage";
import { AlgList } from "@/components/learn/AlgList";

/** A full alg set split into labelled groups, with a jump-to index at the top. */
export function AlgGroups({
  groups,
  pzl = 3,
  stage,
  idPrefix = "",
}: {
  groups: AlgGroup[];
  pzl?: number;
  stage?: CaseStage;
  /** Prefix for section ids, so two AlgGroups on one page can share category names. */
  idPrefix?: string;
}) {
  const slug = (s: string) =>
    idPrefix + s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  return (
    <div className="flex flex-col gap-8">
      <nav aria-label="Case groups" className="flex flex-wrap gap-2">
        {groups.map((g) => (
          <a
            key={g.category}
            href={`#${slug(g.category)}`}
            className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted hover:text-foreground transition"
          >
            {g.category} <span className="opacity-60">{g.algs.length}</span>
          </a>
        ))}
      </nav>

      {groups.map((g) => (
        <section key={g.category} id={slug(g.category)} className="flex flex-col gap-3 scroll-mt-20">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              {g.category}
              <span className="ml-2 text-sm font-normal text-muted">
                {g.algs.length} case{g.algs.length === 1 ? "" : "s"}
              </span>
            </h2>
            {g.description && <p className="mt-1 text-sm text-muted">{g.description}</p>}
          </div>
          <AlgList algs={g.algs} pzl={pzl} stage={stage} />
        </section>
      ))}
    </div>
  );
}
