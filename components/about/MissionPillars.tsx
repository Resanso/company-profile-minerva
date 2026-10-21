"use client";

import { motion } from "motion/react";
import { Blocks, Cpu, ShieldCheck, Target, type LucideIcon } from "lucide-react";
import type { Content } from "@/data/content";
import { EASE_OUT, RevealGroup, RevealItem } from "@/components/motion";

/** One icon per pillar, in mission order. */
const ICONS: LucideIcon[] = [Cpu, ShieldCheck, Blocks, Target];
const PULSE_S = 1.4;

/**
 * Mission as four connected pillars on the deep band. A rail runs through
 * the icon tiles across all four cards with a pulse handed from one card to
 * the next — deep technology → critical systems → sovereignty → impact.
 * Each card: icon tile, watermark index, title, description, keyword chips
 * drawn from its own text. Hover lights the tile and the top rule.
 */
export function MissionPillars({ items }: { items: Content["visionMission"]["mission"]["items"] }) {
  return (
    <RevealGroup className="grid grid-cols-1 gap-px border border-line-on-deep bg-line-on-deep md:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <RevealItem key={item.title} surface="bg-deep" className="group relative overflow-hidden p-6 md:p-8">
            {/* Top rule grows on hover */}
            <span
              aria-hidden
              className="absolute left-0 top-0 h-0.5 w-0 bg-accent-on-deep transition-all duration-300 group-hover:w-full"
            />
            {/* Watermark index */}
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-6 -right-2 select-none font-orbitron text-[7rem] leading-none text-white/[0.04] transition-colors duration-300 group-hover:text-white/[0.07]"
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            {/* Rail through the icon tiles, desktop only, with a hand-off pulse */}
            <span aria-hidden className="absolute inset-x-0 top-[3.5rem] hidden h-px overflow-hidden bg-line-on-deep lg:block">
              <motion.span
                className="absolute top-0 h-px w-16 bg-gradient-to-r from-transparent via-[#2dd4bf] to-transparent"
                initial={{ left: "-20%" }}
                animate={{ left: ["-20%", "110%"] }}
                transition={{
                  duration: PULSE_S,
                  delay: i * PULSE_S,
                  repeat: Infinity,
                  repeatDelay: PULSE_S * (items.length - 1),
                  ease: "linear",
                }}
              />
            </span>

            <div className="relative flex items-center justify-between">
              <motion.span
                className="relative z-10 flex h-12 w-12 items-center justify-center border border-line-on-deep bg-deep text-accent-on-deep transition-colors duration-300 group-hover:border-accent-on-deep group-hover:bg-accent-on-deep/10"
                initial={{ rotate: -8, opacity: 0 }}
                whileInView={{ rotate: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.15 + i * 0.1 }}
              >
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </motion.span>
              <span className="relative z-10 bg-deep pl-3 font-mono text-xs text-accent-on-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="relative mt-8 text-lg leading-snug text-on-deep">{item.title}</h3>
            <p className="relative mt-3 text-sm leading-relaxed text-on-deep-muted">{item.description}</p>

            <ul className="relative mt-6 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-line-on-deep px-2 py-1 text-[0.6875rem] text-on-deep-muted transition-colors duration-300 group-hover:border-on-deep-muted/40 group-hover:text-on-deep"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
