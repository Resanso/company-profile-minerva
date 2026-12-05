"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Content } from "@/data/content";
import { Action } from "@/components/ui/action";
import { BlurWords, EASE_OUT, LiveDot } from "@/components/motion";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE_OUT, delay },
});

/**
 * Home hero: one real IntegrateX field photo, full bleed under a navy tint,
 * the tagline over it, and a proof bar (UC-2 · 8/8 · #1) along the bottom.
 * The only motion is a slow settle of the photo and the text rising in.
 * The bottom padding leaves room for the latest-project card that overlaps
 * the hero's lower edge (app/[lang]/(site)/page.tsx).
 */
export function HomeHero({ t }: { t: Content["ui"]["home"]["hero"] }) {
  const reduced = useReducedMotion();

  return (
    <section id="home" data-analytics-area="hero" className="relative isolate overflow-hidden bg-deep text-white">
      <div className="relative isolate overflow-hidden">
        <motion.img
          src={t.image.src}
          alt={t.image.alt}
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[62%_center]"
          initial={{ scale: reduced ? 1 : 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: reduced ? 0 : 14, ease: "linear" }}
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-deep/70 md:bg-deep/65" />

        <div className="mx-auto flex min-h-[38rem] w-full max-w-7xl flex-col px-6 md:min-h-[42rem] lg:px-10">
          <motion.p
            {...rise(0.2)}
            className="mt-6 flex items-center gap-2 self-start font-mono text-[0.6875rem] uppercase tracking-wider text-white/75 md:mt-8 md:self-end"
          >
            <LiveDot /> {t.liveTag}
          </motion.p>
          <div className="mt-auto max-w-3xl pb-12 pt-20 md:pb-16">
            <motion.p {...rise(0)} className="type-eyebrow text-accent-on-deep">
              {t.eyebrow}
            </motion.p>
            <h1 className="mt-6 font-orbitron text-[clamp(2.25rem,5.2vw,4.25rem)] font-medium leading-[1.06] text-white">
              <BlurWords text={`${t.titleStrong} ${t.titleMuted}`} />
            </h1>
            <motion.p {...rise(0.4)} className="type-lead mt-8 max-w-xl text-white/80">
              {t.lead}
            </motion.p>
            <motion.div {...rise(0.5)} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Action href={t.primary.href} variant="accent">
                {t.primary.label}
              </Action>
              <Action href={t.secondary.href} variant="onDeep">
                {t.secondary.label}
              </Action>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Proof bar */}
      <div className="border-t border-white/15 bg-deep pb-14 md:pb-20">
        <ul className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-3">
          {t.proof.map((p, i) => (
            <motion.li
              key={p.value}
              {...rise(0.7 + i * 0.1)}
              className="flex items-baseline gap-5 border-white/10 px-6 py-5 max-md:border-b md:border-l md:py-6 md:first:border-l-0 lg:px-10"
            >
              <span className="w-20 shrink-0 whitespace-nowrap font-orbitron text-3xl font-medium text-teal md:w-auto">
                {p.value}
              </span>
              <span className="text-sm leading-snug text-on-deep-muted">{p.text}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
