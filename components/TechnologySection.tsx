"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Content } from "@/data/content";
import { Section, SectionHeader, Lattice, Cell, Eyebrow, SectionLabel } from "@/components/ui/section";
import { EASE_OUT, RevealGroup, RevealItem, Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Technology — company profile pages 04 and 05.
 *
 *   04  Our Technology Approach — principles and the physical → digital →
 *       action chain (interactive: select a stage to see what it consists of)
 *   05  Technology Foundation   — the six capability layers underneath it
 */
export function TechnologySection({
  principles,
  stages,
  layers,
  t,
}: {
  principles: Content["technologyPrinciples"];
  stages: Content["flowStages"];
  layers: Content["foundationLayers"];
  t: Content["ui"]["technology"];
}) {
  const [activeStage, setActiveStage] = useState(stages[0].id);
  const stage = stages.find((s) => s.id === activeStage) ?? stages[0];

  return (
    <>
      {/* ── Principles ──────────────────────────────────────────────── */}
      <Section tone="light">
        <SectionLabel>{t.principlesEyebrow}</SectionLabel>
        <RevealGroup>
          <Lattice cols={3} className="mt-8">
            {principles.map((principle) => (
              <RevealItem key={principle.title} surface="bg-surface">
                <Cell>
                  <h3 className="type-item">{principle.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">{principle.description}</p>
                </Cell>
              </RevealItem>
            ))}
          </Lattice>
        </RevealGroup>
      </Section>

      {/* ── The chain ───────────────────────────────────────────────── */}
      <Section id="chain" tone="alt">
        <SectionHeader eyebrow={t.chainEyebrow} title={t.chainTitle} lead={t.chainLead} />

        <Reveal className="mt-16">
          <div className="grid grid-cols-1 gap-px border border-line bg-line lg:grid-cols-[minmax(0,26rem)_1fr]">
            {/* Rail */}
            <div className="bg-surface">
              <ol>
                {stages.map((s, i) => {
                  const isActive = s.id === stage.id;
                  const isLast = i === stages.length - 1;

                  return (
                    <li key={s.id} className="relative">
                      {!isLast && (
                        <span
                          aria-hidden
                          className="absolute left-[2.375rem] top-[3.25rem] h-[calc(100%-2.5rem)] w-px bg-line md:left-[2.875rem]"
                        />
                      )}
                      {isActive && (
                        <motion.span
                          layoutId="chain-active"
                          aria-hidden
                          className="absolute inset-0 bg-surface-alt"
                          transition={{ duration: 0.35, ease: EASE_OUT }}
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveStage(s.id)}
                        aria-current={isActive ? "step" : undefined}
                        className={cn(
                          "relative flex w-full items-center gap-4 px-6 py-4 text-left transition-colors md:px-8",
                          !isActive && "hover:bg-surface-alt/60",
                        )}
                      >
                        <span
                          className={cn(
                            "relative z-10 flex h-7 w-7 shrink-0 items-center justify-center border text-[0.75rem] font-medium transition-colors duration-300",
                            isActive
                              ? "border-accent bg-accent text-white"
                              : "border-line bg-surface text-ink-subtle",
                          )}
                        >
                          {s.index}
                        </span>
                        <span
                          className={cn(
                            "text-[0.9375rem] transition-colors",
                            isActive ? "font-medium text-ink-strong" : "text-ink-muted",
                          )}
                        >
                          {s.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <div className="flex items-center gap-3 border-t border-line px-6 py-4 md:px-8">
                <span aria-hidden className="text-sm text-accent">
                  &#8634;
                </span>
                <p className="type-eyebrow text-ink-subtle">{t.loop}</p>
              </div>
            </div>

            {/* Detail */}
            <div className="relative overflow-hidden bg-surface px-6 py-10 md:px-12 md:py-14">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -4, filter: "blur(2px)" }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                >
                  <Eyebrow>
                    {t.stage} {stage.index} — {stage.label}
                  </Eyebrow>

                  <p className="type-title mt-6 max-w-xl text-ink-strong">
                    {stage.headline}
                  </p>

                  <p className="mt-6 max-w-xl leading-relaxed text-ink-muted">{stage.description}</p>

                  <div className="mt-10">
                    <p className="type-eyebrow text-ink-subtle">{t.consistsOf}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {stage.elements.map((element, i) => (
                        <motion.li
                          key={element}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, ease: EASE_OUT, delay: 0.1 + i * 0.04 }}
                          className="border border-line px-3 py-1.5 text-[0.8125rem] text-ink"
                        >
                          {element}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ── Foundation ──────────────────────────────────────────────── */}
      <Section id="foundation" tone="light">
        <SectionHeader eyebrow={t.foundationEyebrow} title={t.foundationTitle} />

        <RevealGroup>
          <Lattice cols={3} className="mt-16">
            {layers.map((layer) => (
              <RevealItem key={layer.index} surface="bg-surface">
                <Cell className="group relative h-full transition-colors hover:bg-surface-alt">
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-full"
                  />
                  <p className="type-eyebrow text-accent">{layer.index}</p>
                  <h3 className="mt-5 type-item">{layer.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">{layer.description}</p>
                </Cell>
              </RevealItem>
            ))}
          </Lattice>
        </RevealGroup>

        {/* Positioning note — brief non-negotiable #7 */}
        <Reveal className="mt-14 border-t border-line-strong pt-5">
          <p className="max-w-2xl leading-relaxed">
            <span className="font-medium text-ink-strong">{t.fiveGStrong}</span>{" "}
            <span className="text-ink-muted">{t.fiveGRest}</span>
          </p>
        </Reveal>
      </Section>
    </>
  );
}
