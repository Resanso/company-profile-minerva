"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import type { Content } from "@/data/content";
import { Link } from "@/components/ui/link";
import { SectionHeader } from "@/components/ui/section";
import { EASE_OUT } from "@/components/motion";
import { FutureTechMark } from "@/components/brand/FutureTechMark";
import { cn } from "@/lib/utils";

/** What each tile shows, by position: About, Why, Team, Contact. */
const MEDIA: ({ kind: "photo"; src: string; pos: string } | { kind: "team"; srcs: string[] } | { kind: "mark" })[] = [
  { kind: "photo", src: "/demoday/demo-day-screens.jpg", pos: "object-[50%_45%]" },
  { kind: "photo", src: "/demoday/edge-unit.jpg", pos: "object-center" },
  { kind: "team", srcs: ["/team/Adrian.jpeg", "/team/Dhafin.jpeg", "/team/Resan.jpeg"] },
  { kind: "mark" },
];

/** Greyscale and dimmed on desktop until the tile is hovered or focused. */
const IMG = "h-full w-full object-cover transition-[filter,opacity] duration-500 lg:opacity-75 lg:grayscale lg:group-hover:opacity-100 lg:group-hover:grayscale-0 lg:group-focus-visible:opacity-100 lg:group-focus-visible:grayscale-0";

/**
 * "Explore Future Tech" — Siemens' closing band of company tiles. Real
 * photos from the IntegrateX Demo Day and the team; each tile wipes in from
 * the top once, and on hover the photo takes its colour back, a teal rule
 * draws across the top and the arrow moves.
 */
export function ExploreSection({ c }: { c: Content }) {
  const t = c.ui.home.explore;
  const reduced = useReducedMotion();

  return (
    <section id="explore" className="bg-surface-alt pb-20 pt-20 md:py-32">
      <div className="mx-auto w-full max-w-site px-6 lg:px-10">
        <SectionHeader index="08" eyebrow={t.eyebrow} title={t.title} />

        <motion.ul
          initial={reduced ? false : "hidden"}
          whileInView="shown"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid grid-cols-1 gap-px border border-line-on-deep bg-line-on-deep sm:grid-cols-2 lg:grid-cols-4">
          {t.tiles.map((tile, i) => {
            const media = MEDIA[i] ?? { kind: "mark" as const };
            const contact = media.kind === "mark";
            return (
              <motion.li
                key={tile.href}
                className="bg-deep text-on-deep"
                variants={{
                  hidden: { clipPath: "inset(0 0 100% 0)" },
                  shown: { clipPath: "inset(0 0 0% 0)", transition: { duration: 0.9, delay: 0.1 + i * 0.08, ease: EASE_OUT } },
                }}
              >
                <Link
                  href={tile.href}
                  className="group relative grid h-full grid-cols-[7.5rem_1fr] outline-none sm:flex sm:flex-col"
                >
                  {/* Teal rule drawn across the top on hover */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-teal transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />

                  <span
                    className={cn(
                      "relative block overflow-hidden sm:aspect-[16/10] lg:aspect-[4/3]",
                      contact ? "bg-accent" : "bg-deep-soft",
                    )}
                  >
                    {media.kind === "photo" && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={media.src} alt="" className={cn(IMG, media.pos)} />
                    )}
                    {media.kind === "team" && (
                      <span className="grid h-full grid-cols-3 gap-px">
                        {media.srcs.map((src, j) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            key={src}
                            src={src}
                            alt=""
                            className={cn(IMG, "object-[50%_20%]")}
                            style={{ transitionDelay: `${j * 80}ms` }}
                          />
                        ))}
                      </span>
                    )}
                    {contact && (
                      <span className="flex h-full flex-col justify-between p-4 sm:p-6">
                        <FutureTechMark onDark className="h-12 self-start sm:h-14" />
                        <span className="hidden font-mono text-[0.6875rem] uppercase leading-relaxed tracking-wider text-white/75 sm:block">
                          Tangerang, Banten
                        </span>
                      </span>
                    )}
                  </span>

                  <span
                    className={cn(
                      "flex flex-1 flex-col p-5 transition-colors duration-300 sm:p-6",
                      contact ? "group-hover:bg-signal group-focus-visible:bg-signal" : "group-hover:bg-deep-soft group-focus-visible:bg-deep-soft",
                    )}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[0.6875rem] tabular-nums text-teal">0{i + 1}</span>
                      <span className="type-eyebrow text-on-deep-muted">{tile.eyebrow}</span>
                    </span>
                    <span className="mt-3 text-lg leading-snug tracking-[-0.02em] text-on-deep sm:mt-4 sm:text-2xl sm:leading-[1.12]">{tile.title}</span>
                    <span className="mt-4 sm:mt-auto sm:pt-6">
                      <ArrowRight
                        aria-hidden
                        className="h-5 w-5 text-accent-on-deep transition-transform duration-300 group-hover:translate-x-1.5"
                      />
                    </span>
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
