import type { Content } from "@/data/content";
import { Section, SectionHeader } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { MinervaMark } from "@/components/brand/MinervaMark";
import { DrawLine, RevealGroup, RevealItem, Reveal } from "@/components/motion";

/**
 * Company profile page 08 — Industrial Implementation. Shows the real
 * deployment architecture end to end, paired with an actual photograph from
 * the pilot site (not a 3D illustration) — the brief is explicit that this
 * page should prove the technology exists beyond the lab. The chain draws in
 * step by step as it scrolls into view.
 */
export function ImplementationSection({ c }: { c: Content }) {
  const t = c.ui.implementation;
  const stages = c.implementationStages;

  return (
    <Section id="implementation" tone="light">
      <SectionHeader eyebrow={t.eyebrow} title={t.title} align="start" />

      <div className="mt-16 grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        {/* Architecture chain */}
        <RevealGroup>
          <ol className="relative">
            {stages.map((stage, i) => {
              const isLast = i === stages.length - 1;
              const isMinerva = stage.label === "MINERVA";

              return (
                <RevealItem as="li" key={stage.label} className="relative pl-11">
                    {!isLast && (
                      <DrawLine
                        delay={0.15 + i * 0.08}
                        className="absolute left-[0.6rem] top-8 h-[calc(100%-0.5rem)] w-px bg-line"
                      />
                    )}
                    <span
                      aria-hidden
                      className={`absolute left-0 top-1 h-[1.15rem] w-[1.15rem] border ${
                        isMinerva ? "border-accent bg-accent" : "border-line-strong bg-surface"
                      }`}
                    />
                    <div className="pb-8">
                      {isMinerva ? (
                        <MinervaMark size="sm" />
                      ) : (
                        <p className="text-[0.9375rem] text-ink">{stage.label}</p>
                      )}
                    </div>
                </RevealItem>
              );
            })}
          </ol>
        </RevealGroup>

        {/* Real documentation */}
        <Reveal>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 aspect-[16/10] overflow-hidden bg-surface-sunken">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/pilot/Pilot.jpeg"
                alt={c.projects[0].gallery?.[0]?.alt ?? ""}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-square overflow-hidden bg-surface-sunken">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/pilot/Pilot2.jpeg"
                alt={c.projects[0].gallery?.[1]?.alt ?? ""}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex aspect-square flex-col justify-center border border-line px-6">
              <p className="type-eyebrow text-ink-subtle">{t.status}</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink">{t.statusValue}</p>
            </div>
          </div>
          <div className="mt-8">
            <Action href="/projects/aluminium-processing-plant" variant="quiet">
              {t.caseStudy} →
            </Action>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
