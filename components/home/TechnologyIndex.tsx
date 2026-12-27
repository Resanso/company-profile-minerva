"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Content } from "@/data/content";
import { Link } from "@/components/ui/link";
import { SectionHeader } from "@/components/ui/section";
import { EASE_OUT } from "@/components/motion";
import { cn } from "@/lib/utils";

/** One real image per capability. App screens are always shown whole; only the photo fills the frame. */
const MEDIA: Record<string, { src: string; fit: string }> = {
  "digital-twin": { src: "/minerva/flux-twin.webp", fit: "object-contain" },
  "industrial-ai": { src: "/minerva/flux-pm2.webp", fit: "object-contain" },
  "computer-vision": { src: "/demoday/cabin-camera.jpg", fit: "object-cover" },
  connectivity: { src: "/minerva/argus-live.webp", fit: "object-contain" },
  "ai-agent": { src: "/minerva/flux-ai.webp", fit: "object-contain" },
};

type Props = { c: Pick<Content, "technologyTopics" | "projects" | "minervaApps" | "flux" | "ui"> };

/**
 * Home technology block: the core capabilities as a numbered index in large
 * type. Opening a row shows what it does, where it has run (a project) and
 * where it lives in MINERVA; the image beside the list follows the open row.
 * One row is always open. FLUX screens carry their status line.
 */
export function TechnologyIndex({ c }: Props) {
  const t = c.ui.home.technology;
  const topics = c.technologyTopics;
  const [active, setActive] = useState(0);

  const media = (i: number, className: string) => {
    const topic = topics[i];
    const m = MEDIA[topic.id];
    return (
      <figure>
        <div className={cn("relative overflow-hidden bg-deep", className)}>
          <AnimatePresence initial={false}>
            <motion.div
              key={topic.id}
              className="absolute inset-0"
              initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.04 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1, zIndex: 1 }}
              exit={{ opacity: 1, zIndex: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
            >
              <Image src={m.src} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className={m.fit} />
            </motion.div>
          </AnimatePresence>
        </div>
        {/* Fixed height, so the list never shifts when the caption changes. */}
        <figcaption className="mt-3 min-h-10 text-xs leading-relaxed text-ink-muted">
          {topic.app === "flux" ? c.flux.status : topic.id === "connectivity" ? c.ui.minerva.argusNote : ""}
        </figcaption>
      </figure>
    );
  };

  return (
    <section id="technology" className="bg-surface-alt py-20 md:py-32">
      <div className="mx-auto w-full max-w-site px-6 lg:px-10">
        <SectionHeader index="02" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

        <div className="mt-14 grid grid-cols-1 gap-x-16 md:mt-20 lg:grid-cols-[1fr_1.15fr]">
          <ul className="border-t border-line-strong">
            {topics.map((topic, i) => {
              const open = i === active;
              const project = topic.projectSlug ? c.projects.find((p) => p.slug === topic.projectSlug) : undefined;
              const app = c.minervaApps.find((a) => a.id === topic.app);
              return (
                <li key={topic.id} className="border-b border-line-strong">
                  <h3>
                    <button
                      type="button"
                      id={`tech-${topic.id}`}
                      aria-expanded={open}
                      aria-controls={`tech-panel-${topic.id}`}
                      onClick={() => setActive(i)}
                      className={cn(
                        "group flex w-full items-baseline gap-5 py-5 text-left text-[clamp(1.625rem,3.2vw,3rem)] leading-none tracking-[-0.04em] transition-colors duration-300 md:gap-8 md:py-6",
                        open ? "text-ink-strong" : "text-ink-subtle hover:text-ink-strong",
                      )}
                    >
                      <span className={cn("type-eyebrow w-6 shrink-0 self-center", open ? "text-accent" : "text-ink-subtle")}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="transition-transform duration-300 ease-out group-hover:translate-x-1">{topic.label}</span>
                    </button>
                  </h3>
                  <motion.div
                    id={`tech-panel-${topic.id}`}
                    role="region"
                    aria-labelledby={`tech-${topic.id}`}
                    inert={!open}
                    className="overflow-hidden"
                    initial={false}
                    animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: EASE_OUT }}
                  >
                    <div className="pb-9 md:pl-14">
                      <div className="mb-7 lg:hidden">{open && media(i, "aspect-[5/3]")}</div>
                      <p className="max-w-lg text-lg leading-snug tracking-[-0.015em] text-ink-strong">{topic.title}</p>
                      <p className="mt-3 max-w-lg leading-relaxed text-ink-muted">{topic.description}</p>
                      <dl className="mt-7 max-w-lg border-t border-line text-[0.9375rem]">
                        {project && (
                          <Row label={t.relatedProject} href={`/projects/${project.slug}`}>
                            {project.shortTitle}
                          </Row>
                        )}
                        {app && (
                          <Row label={t.relatedProduct} href={`/minerva#${app.id}`}>
                            <span className="font-minerva">{app.name}</span>
                          </Row>
                        )}
                        <Row label={t.eyebrow} href={topic.href}>
                          {c.ui.common.learnMore}
                        </Row>
                      </dl>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <div className="sticky top-[calc(var(--nav-h)+2rem)]">{media(active, "aspect-[5/3] w-full")}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, href, children }: { label: string; href: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[8rem_1fr] items-center border-b border-line sm:grid-cols-[10rem_1fr]">
      <dt className="type-eyebrow text-ink-subtle">{label}</dt>
      <dd>
        <Link href={href} className="group flex items-center justify-between gap-4 py-3 text-ink-strong transition-colors hover:text-accent">
          {children}
          <ArrowRight aria-hidden strokeWidth={1.5} className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </dd>
    </div>
  );
}
