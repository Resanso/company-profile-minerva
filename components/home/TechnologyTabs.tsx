"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Content } from "@/data/content";
import { Link } from "@/components/ui/link";
import { SectionHeader } from "@/components/ui/section";
import { EASE_OUT } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Home technology block after Siemens' "Upgrade reality": a tab list of core
 * capabilities on the left; on the right a mosaic of where that capability
 * is explained, where it is already running (a project), and where it lives
 * in MINERVA. Tabs follow the WAI-ARIA tabs pattern (arrow keys move focus).
 */
export function TechnologyTabs({ c }: { c: Pick<Content, "technologyTopics" | "projects" | "minervaApps" | "ui"> }) {
  const t = c.ui.home.technology;
  const topics = c.technologyTopics;
  const [active, setActive] = useState(0);
  const topic = topics[active];
  const project = topic.projectSlug ? c.projects.find((p) => p.slug === topic.projectSlug) : undefined;
  const app = c.minervaApps.find((a) => a.id === topic.app);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + topics.length) % topics.length;
    setActive(next);
    document.getElementById(`tech-tab-${topics[next].id}`)?.focus();
  };

  return (
    <section id="technology" className="bg-surface-alt py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <SectionHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} align="start" />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[16rem_1fr]">
          {/* Tabs */}
          <div
            role="tablist"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="scrollbar-hide -mx-6 flex gap-1 overflow-x-auto px-6 lg:mx-0 lg:flex-col lg:px-0"
          >
            {topics.map((tp, i) => {
              const isActive = i === active;
              return (
                <button
                  key={tp.id}
                  id={`tech-tab-${tp.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls="tech-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={cn(
                    "relative shrink-0 px-4 py-3 text-left text-[0.9375rem] transition-colors",
                    isActive ? "font-medium text-ink-strong" : "text-ink-muted hover:text-ink-strong",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tech-tab"
                      aria-hidden
                      className="absolute inset-0 border-l-2 border-accent bg-accent-soft/50"
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                    />
                  )}
                  <span className="relative">{tp.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mosaic */}
          <div id="tech-panel" role="tabpanel" aria-labelledby={`tech-tab-${topic.id}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2"
              >
                {/* Explanation */}
                <Link
                  href={topic.href}
                  className="group flex flex-col bg-deep p-8 text-on-deep md:row-span-2 md:p-10"
                >
                  <p className="type-eyebrow text-accent-on-deep">{topic.label}</p>
                  <p className="type-title mt-6 font-light leading-snug">{topic.title}</p>
                  <p className="mt-5 leading-relaxed text-on-deep-muted">{topic.description}</p>
                  <span className="mt-auto flex items-center gap-2 pt-10 text-[0.9375rem] font-semibold">
                    {c.ui.common.learnMore}
                    <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>

                {/* Where it runs */}
                {project && (
                  <Link href={`/projects/${project.slug}`} className="group flex gap-5 bg-surface p-6 transition-colors hover:bg-surface-alt">
                    {project.image && (
                      <div className="hidden h-24 w-28 shrink-0 overflow-hidden bg-surface-sunken sm:block">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={project.image.src} alt="" className="h-full w-full object-cover" />
                      </div>
                    )}
                    <div>
                      <p className="type-eyebrow flex items-center gap-2 text-accent">
                        {t.relatedProject} · {project.stageLabel}
                      </p>
                      <p className="mt-3 leading-snug text-ink-strong">{project.title}</p>
                      <p className="mt-2 text-xs text-ink-muted">{project.site}</p>
                    </div>
                  </Link>
                )}

                {/* Where it lives in MINERVA */}
                {app && (
                  <Link
                    href={`/minerva#${app.id}`}
                    className={cn(
                      "group flex flex-col bg-surface p-6 transition-colors hover:bg-surface-alt",
                      !project && "md:row-span-2",
                    )}
                  >
                    <p className="type-eyebrow text-ink-subtle">{t.relatedProduct}</p>
                    <p className="mt-3 font-minerva tracking-wide text-ink-strong">{app.name}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{app.tagline}</p>
                    <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-accent">
                      {c.ui.common.learnMore}
                      <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
