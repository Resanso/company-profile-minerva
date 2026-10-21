import { pageContext, pageMetadata, type LangParams } from "@/lib/page";
import { PageHero } from "@/components/ui/page-hero";
import { ChallengeSection } from "@/components/ChallengeSection";
import { TechnologySection } from "@/components/TechnologySection";
import { ImplementationSection } from "@/components/ImplementationSection";
import { ApplicationsSection } from "@/components/ApplicationsSection";
import { SceneLoop } from "@/components/iso/SceneLoop";

export async function generateMetadata({ params }: LangParams) {
  const { lang, c } = await pageContext(params);
  return pageMetadata(lang, "/technology", c.ui.technologyPage.eyebrow, c.ui.technologyPage.lead);
}

/**
 * Technology — brief pages 03, 04, 05, 08 and 09 in sequence: the problem,
 * the approach and chain, the foundation, real implementation, applications.
 */
export default async function TechnologyPage({ params }: LangParams) {
  const { c } = await pageContext(params);
  const t = c.ui.technologyPage;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.lead}
        homeLabel={c.ui.common.home}
        breadcrumb={[{ label: t.eyebrow, href: "/technology" }]}
        media={
          <SceneLoop
            kind="chain"
            id="chain"
            steps={c.flowStages.length}
            iso={c.ui.iso}
            className="aspect-[16/9] border border-line bg-[#0b111a]"
          />
        }
      />
      <ChallengeSection c={c} />
      <TechnologySection
        principles={c.technologyPrinciples}
        stages={c.flowStages}
        layers={c.foundationLayers}
        t={c.ui.technology}
      />
      <ImplementationSection c={c} />
      <ApplicationsSection c={c} />
    </>
  );
}
