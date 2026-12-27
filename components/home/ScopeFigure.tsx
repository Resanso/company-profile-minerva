/**
 * How far an engagement reaches at each lifecycle stage. Nine sites of four
 * assets each; the middle one is where the work starts. Assess frames the site
 * and marks one problem, Pilot runs one asset, Deploy fills the site, Operate
 * keeps it live, Expand carries it to the others. Schematic, not a count.
 */
const CELL = 14;
const ASSET = 18; // cell + gap inside a site
const SITE = 44; // site + gap between sites

export function ScopeFigure({ stage, className }: { stage: number; className?: string }) {
  const cells = Array.from({ length: 36 }, (_, i) => {
    const site = Math.floor(i / 4);
    const asset = i % 4;
    const x = (site % 3) * SITE + (asset % 2) * ASSET;
    const y = Math.floor(site / 3) * SITE + Math.floor(asset / 2) * ASSET;
    const home = site === 4;
    const first = home && asset === 0;
    const on = stage === 4 || (home && stage >= 2) || (first && stage === 1);
    return { x, y, home, first, on };
  });

  return (
    <svg viewBox="-1 -1 122 122" aria-hidden className={className}>
      {/* Expansion runs out from the first site. */}
      {stage === 4 && <path d="M60 0V120M0 60H120M16 16L104 104M104 16L16 104" className="stroke-accent-on-deep" strokeOpacity={0.45} />}
      {cells.map((c, i) => (
        <rect
          key={i}
          x={c.x + 0.5}
          y={c.y + 0.5}
          width={CELL - 1}
          height={CELL - 1}
          className={
            c.on
              ? c.home
                ? "fill-accent-on-deep stroke-accent-on-deep"
                : "fill-[#0b5a66] stroke-accent-on-deep"
              : c.first && stage === 0
                ? "fill-deep stroke-accent-on-deep"
                : c.home
                  ? "fill-deep stroke-on-deep-muted"
                  : "fill-deep stroke-[#3a444f]"
          }
        />
      ))}
      {/* Frame around the first site: dashed while assessing, live in operation. */}
      {stage === 0 && <rect x={38.5} y={38.5} width={43} height={43} fill="none" strokeDasharray="4 3" className="stroke-white" />}
      {stage === 3 && (
        <rect x={38.5} y={38.5} width={43} height={43} fill="none" className="animate-pulse stroke-accent-on-deep motion-reduce:animate-none" />
      )}
    </svg>
  );
}
