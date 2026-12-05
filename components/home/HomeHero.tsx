"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Content } from "@/data/content";
import { Action } from "@/components/ui/action";
import { BlurWords, EASE_OUT } from "@/components/motion";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE_OUT, delay },
});

/**
 * Home hero: one real IntegrateX field photo, full bleed under a navy tint,
 * and the tagline over it.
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
          <div className="mt-auto max-w-3xl pb-28 pt-24 md:pb-36">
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
    </section>
  );
}
