import type { Content } from "@/data/content";
import { RevealGroup, RevealItem, Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * MINERVA platform architecture, drawn with hairlines on the deep band:
 * platform → three engines → their intelligence outputs → shared industrial
 * data layer → physical sources. Built in HTML rather than an image so the
 * labels stay readable, translatable and indexable.
 *
 * Motion: tiers rise in top to bottom; small pulses travel the connectors —
 * up from the sources (data in), down to the outputs (intelligence out).
 * Connectors are only drawn from md up; on mobile the stack reads top-down.
 */
export function MinervaArchitecture({ c }: { c: Content }) {
  const { pillars, dataLayer, sources } = c.minervaArchitecture;

  return (
    <figure aria-label="MINERVA platform architecture">
      {/* Platform */}
      <Reveal>
        <div className="border border-t-2 border-line-on-deep border-t-accent-on-deep bg-deep/80 px-6 py-6 text-center">
          <p className="font-minerva text-xl uppercase text-on-deep">MINERVA</p>
          <p className="type-eyebrow mt-2 text-on-deep-muted">{c.ui.minerva.platformLabel}</p>
        </div>
      </Reveal>

      <Fork direction="down" />

      {/* Engines + outputs */}
      <RevealGroup className="mt-6 grid grid-cols-1 gap-6 md:mt-0 md:grid-cols-3 md:gap-8">
        {pillars.map((pillar, i) => (
          <RevealItem key={pillar.title} className="flex flex-col items-stretch">
            <Connector className="hidden md:block" />
            <div className="flex-1 border border-line-on-deep bg-deep-soft/80 px-5 py-5">
              <p className="text-lg text-on-deep">{pillar.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-on-deep-muted">{pillar.description}</p>
            </div>
            <Connector pulse="down" delay={i * 0.4} />
            <div className="border border-dashed border-line-on-deep bg-deep/80 px-5 py-3 text-center">
              <p className="type-eyebrow text-accent-on-deep">{pillar.output}</p>
            </div>
            <Connector className="hidden md:block" pulse="up" delay={0.6 + i * 0.4} />
          </RevealItem>
        ))}
      </RevealGroup>

      <Fork direction="up" />

      {/* Data layer + sources */}
      <Reveal className="mt-6 md:mt-0">
        <div className="border border-line-on-deep bg-deep-soft/80 px-6 py-5 text-center">
          <p className="text-lg text-on-deep">{dataLayer.title}</p>
          <p className="mt-2 text-sm text-on-deep-muted">{dataLayer.description}</p>
        </div>

        <Connector pulse="up" />

        <ul className="flex flex-wrap justify-center gap-2">
          {sources.map((source) => (
            <li
              key={source}
              className="border border-line-on-deep bg-deep/80 px-3 py-1.5 text-[0.8125rem] text-on-deep-muted"
            >
              {source}
            </li>
          ))}
        </ul>
      </Reveal>
    </figure>
  );
}

/** A vertical hairline, optionally carrying a travelling pulse. */
function Connector({
  pulse,
  delay = 0,
  className,
}: {
  pulse?: "up" | "down";
  delay?: number;
  className?: string;
}) {
  return (
    <span aria-hidden className={cn("relative mx-auto block h-6 w-px overflow-hidden bg-minerva-slate-2", className)}>
      {pulse && (
        <span
          className="absolute left-0 top-0 h-2 w-px bg-accent-on-deep motion-reduce:hidden"
          style={{
            animation: `pulse-travel 2.4s linear ${delay}s infinite`,
            animationDirection: pulse === "up" ? "reverse" : "normal",
          }}
        />
      )}
    </span>
  );
}

/**
 * Branch connector between a full-width box and the three columns: a trunk
 * at the centre and a crossbar spanning the column centres (1/6 → 5/6).
 */
function Fork({ direction }: { direction: "down" | "up" }) {
  return (
    <div aria-hidden className="relative hidden h-6 md:block">
      <span
        className={cn(
          "absolute left-1/2 h-full w-px bg-minerva-slate-2",
          direction === "down" ? "top-0" : "bottom-0",
        )}
      />
      <span
        className={cn(
          "absolute left-[calc((100%-4rem)/6)] right-[calc((100%-4rem)/6)] h-px bg-minerva-slate-2",
          direction === "down" ? "bottom-0" : "top-0",
        )}
      />
    </div>
  );
}
