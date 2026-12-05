import { ArrowRight } from "lucide-react";
import { pageContext, pageMetadata, type LangParams } from "@/lib/page";
import { Link } from "@/components/ui/link";
import { SectionHeader } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { HomeHero } from "@/components/home/HomeHero";
import { TechnologyTabs } from "@/components/home/TechnologyTabs";
import { NewsSection } from "@/components/home/NewsSection";
import { ExploreSection } from "@/components/home/ExploreSection";
import { PartnersBar } from "@/components/PartnersBar";
import { PressStrip } from "@/components/PressSection";
import { MinervaFlagshipSection } from "@/components/MinervaFlagshipSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { ProjectCard, RecognitionCard } from "@/components/projects/ProjectCard";
import { RevealGroup, RevealItem } from "@/components/motion";

export async function generateMetadata({ params }: LangParams) {
  const { lang } = await pageContext(params);
  return pageMetadata(lang, "");
}

/**
 * Home — a Siemens-style hub rather than the whole profile on one page.
 * Order follows the brief's credibility progression in compressed form:
 * claim (hero) → proof in the field (projects, right after the hero) →
 * technology → product → where it applies → what's happening → the company.
 * Each block hands off to its own page for depth.
 */
export default async function HomePage({ params }: LangParams) {
  const { c } = await pageContext(params);
  const h = c.ui.home;
  const latest = c.projects.find((p) => p.stage === "PoC");

  return (
    <>
      <HomeHero t={h.hero} />

      {/* ── Latest project: a card that overlaps the hero's lower edge ── */}
      {latest && (
        <div className="relative z-10 bg-surface">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Link
              href={`/projects/${latest.slug}`}
              className="group -mt-14 grid grid-cols-1 border border-line bg-surface transition-colors hover:border-ink-strong md:-mt-20 md:grid-cols-[18rem_1fr_auto]"
            >
              <div className="aspect-[16/9] overflow-hidden bg-deep md:aspect-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={h.teaser.image} alt={h.teaser.imageAlt} className="h-full w-full object-cover" />
              </div>
              <div className="p-6 md:p-8">
                <p className="type-eyebrow flex items-center gap-2 text-accent">
                  <span aria-hidden className="h-2 w-2 bg-accent" />
                  {h.teaser.label}
                </p>
                <p className="mt-3 text-xl font-medium leading-snug text-ink-strong md:text-2xl">{h.teaser.title}</p>
                <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-muted">{h.teaser.text}</p>
              </div>
              <div className="flex items-end px-6 pb-6 md:items-center md:px-8 md:pb-0">
                <span className="inline-flex items-center gap-2 bg-accent px-5 py-3 text-[0.9375rem] font-semibold text-white transition-colors group-hover:bg-accent-hover">
                  {h.teaser.link}
                  <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      )}

      <PartnersBar c={c} />

      <PressStrip c={c} />

      {/* ── Proven in the field ──────────────────────────────────── */}
      <section id="projects" className="bg-deep py-20 text-on-deep md:py-28">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader tone="deep" eyebrow={h.proven.eyebrow} title={h.proven.title} lead={h.proven.lead} align="start" />
            <Action href="/projects" variant="onDeep" size="sm">
              {c.ui.common.allProjects}
            </Action>
          </div>
          <RevealGroup className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {c.projects.map((project) => (
              <RevealItem key={project.slug}>
                <ProjectCard project={project} c={c} tone="deep" />
              </RevealItem>
            ))}
            {/* Recognition completes the row: the project + the hackathon win. */}
            <RevealItem>
              <RecognitionCard c={c} />
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <TechnologyTabs c={c} />

      <MinervaFlagshipSection c={c} variant="spotlight" />

      <IndustriesSection c={c} />

      <NewsSection c={c} />

      <ExploreSection c={c} />
    </>
  );
}
