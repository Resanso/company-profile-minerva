"use client";

import { motion } from "motion/react";
import type { Content } from "@/data/content";
import { Action } from "@/components/ui/action";
import { BlurWords, CountUp, EASE_OUT } from "@/components/motion";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE_OUT, delay },
});

/**
 * Home hero, "Industrial Editorial" (company profile Dec 2026): white, big
 * type, one real photo from the IntegrateX trial, and the three facts from
 * the profile's "At a glance" page. No overlays, glows or glass panels.
 */
export function HomeHero({ t }: { t: Content["ui"]["home"]["hero"] }) {
  return (
    <section id="home" data-analytics-area="hero" className="border-b border-line bg-surface">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-6 pb-16 pt-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:px-10 lg:pb-20 lg:pt-20">
        <div>
          <motion.p {...rise(0)} className="type-eyebrow text-accent">
            {t.eyebrow}
          </motion.p>
          <h1 className="mt-6 font-orbitron text-[clamp(2.5rem,5.2vw,4.25rem)] font-medium leading-[1.05] text-ink-strong">
            <BlurWords text={t.title} />
          </h1>
          <motion.p {...rise(0.4)} className="type-lead mt-8 max-w-xl text-ink-muted">
            {t.lead}
          </motion.p>
          <motion.div {...rise(0.5)} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Action href={t.primary.href}>{t.primary.label}</Action>
            <Action href={t.secondary.href} variant="outline">
              {t.secondary.label}
            </Action>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE_OUT }}
          className="aspect-[4/3] overflow-hidden bg-surface-sunken lg:aspect-[5/6]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.image.src} alt={t.image.alt} className="h-full w-full object-cover" fetchPriority="high" />
        </motion.div>
      </div>

      {/* At a glance */}
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <dl className="grid grid-cols-1 border-t border-line sm:grid-cols-3">
          {t.stats.map((s, i) => (
            <motion.div
              key={s.value}
              {...rise(0.6 + i * 0.1)}
              className="border-b border-line py-8 sm:border-b-0 sm:pr-8 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-8"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <p className="type-stat text-accent">
                  <CountUp value={s.value} />
                </p>
                <p className="type-eyebrow mt-3 text-ink-strong">{s.label}</p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-muted">{s.text}</p>
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
