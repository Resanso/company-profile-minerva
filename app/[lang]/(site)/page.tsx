import { pageContext, pageMetadata, type LangParams } from "@/lib/page";
import { ScrollStatement, Section, SectionHeader } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { HomeHero } from "@/components/home/HomeHero";
import { LatestProject } from "@/components/home/LatestProject";
import { FeaturedProject } from "@/components/home/FeaturedProject";
import { TechnologyIndex } from "@/components/home/TechnologyIndex";
import { NewsSection } from "@/components/home/NewsSection";
import { ExploreSection } from "@/components/home/ExploreSection";
import { PartnersBar } from "@/components/PartnersBar";
import { PressStrip } from "@/components/PressSection";
import { MinervaFlagshipSection } from "@/components/MinervaFlagshipSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { BusinessModel } from "@/components/home/BusinessModel";
import { HowWeWorkSection } from "@/components/home/HowWeWorkSection";
import { RecognitionCard, ResearchCard } from "@/components/projects/ProjectCard";
import { RevealGroup, RevealItem } from "@/components/motion";

export async function generateMetadata({ params }: LangParams) {
  const { lang } = await pageContext(params);
  return pageMetadata(lang, "");
}

/**
 * Home — a hub rather than the whole profile on one page: film hero, then
 * numbered bands that alternate dark and light. Order follows the brief's
 * credibility progression: claim (hero) → proof in the field →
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

      {/* ── Latest project: announcement bar under the hero ── */}
      {latest && <LatestProject c={c} project={latest} />}

      <PartnersBar c={c} />

      <PressStrip c={c} />

      {/* ── What we do, in one sentence ──────────────────────────── */}
      <Section tone="light">
        <ScrollStatement text={h.statement} className="max-w-[24ch] leading-[1.08] md:max-w-[30ch]" />
      </Section>

      {/* ── Proven in the field ──────────────────────────────────── */}
      <Section id="projects" tone="deep">
        <SectionHeader
          tone="deep"
          index="01"
          eyebrow={h.proven.eyebrow}
          title={h.proven.title}
          lead={h.proven.lead}
          action={
            <Action href="/projects" variant="onDeep" size="sm" arrow className="-mt-1 shrink-0">
              {c.ui.common.allProjects}
            </Action>
          }
        />
        <div className="mt-14 space-y-24 md:mt-20">
          {c.projects.map((project) => (
            <FeaturedProject key={project.slug} c={c} project={project} />
          ))}
        </div>
        {/* The hackathon win, and the founding team's 2024 research (generic, confidential). */}
        <RevealGroup className="mt-20 grid grid-cols-1 gap-px border border-line-on-deep bg-line-on-deep md:mt-28 md:grid-cols-2">
          <RevealItem surface="bg-deep">
            <RecognitionCard c={c} />
          </RevealItem>
          <RevealItem surface="bg-deep">
            <ResearchCard c={c} />
          </RevealItem>
        </RevealGroup>
      </Section>

      <TechnologyIndex c={c} />

      <MinervaFlagshipSection c={c} variant="spotlight" />

      <HowWeWorkSection c={c} />

      <BusinessModel c={c} index="05" />

      <IndustriesSection c={c} tone="alt" />

      <NewsSection c={c} />

      <ExploreSection c={c} />
    </>
  );
}
