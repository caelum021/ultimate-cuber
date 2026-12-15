import { caseImageUrl, type CaseStage } from "@/lib/caseImage";

function Face({
  moves,
  pzl,
  size,
  bottom,
  stage,
}: {
  moves: string;
  pzl: number;
  size: number;
  bottom?: boolean;
  stage?: CaseStage;
}) {
  const url = caseImageUrl(moves, pzl, bottom, stage);
  if (!url) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt=""
      loading="lazy"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="shrink-0 select-none"
    />
  );
}

/**
 * A plan-view diagram of the case an algorithm solves. When `bothFaces` is set
 * (e.g. Ortega PBL, which permutes both layers) it shows the yellow top face and
 * the white bottom face side by side. `stage` greys out stickers that don't
 * matter for the case (e.g. only yellow for OLL).
 */
export function CaseDiagram({
  moves,
  pzl = 3,
  size = 56,
  bothFaces = false,
  stage,
}: {
  moves: string;
  pzl?: number;
  size?: number;
  bothFaces?: boolean;
  stage?: CaseStage;
}) {
  if (!bothFaces) return <Face moves={moves} pzl={pzl} size={size} stage={stage} />;
  return (
    <div className="flex items-center gap-1 shrink-0">
      <Face moves={moves} pzl={pzl} size={size} stage={stage} />
      <Face moves={moves} pzl={pzl} size={size} bottom stage={stage} />
    </div>
  );
}
