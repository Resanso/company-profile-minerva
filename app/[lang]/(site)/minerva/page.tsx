import { pageContext, pageMetadata, type LangParams } from "@/lib/page";
import { Section, SectionHeader } from "@/components/ui/section";
import { MinervaFlagshipSection } from "@/components/MinervaFlagshipSection";
import { ArgusSection, FluxSection, MinervaTodaySection } from "@/components/minerva/MinervaApps";
import { ProjectCard, RecognitionCard } from "@/components/projects/ProjectCard";
import { RevealGroup, RevealItem } from "@/components/motion";

export async function generateMetadata({ params }: LangParams) {
  const { lang, c } = await pageContext(params);
  return pageMetadata(lang, "/minerva", "MINERVA", c.ui.minerva.lead);
}

/** MINERVA — platform statement, ARGUS, FLUX, what works today, data posture, where it runs. */
export default async function MinervaPage({ params }: LangParams) {
  const { c } = await pageContext(params);
  const t = c.ui.minerva;

  return (
    <>
      <MinervaFlagshipSection c={c} variant="full" />
      <ArgusSection c={c} />
      <FluxSection c={c} />
      <MinervaTodaySection c={c} />

      <Section id="in-the-field" tone="light">
        <SectionHeader eyebrow={t.fieldEyebrow} title={t.fieldTitle} align="start" />
        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {c.projects.map((project) => (
            <RevealItem key={project.slug}>
              <ProjectCard project={project} c={c} />
            </RevealItem>
          ))}
          <RevealItem>
            <RecognitionCard c={c} tone="light" />
          </RevealItem>
        </RevealGroup>
      </Section>
    </>
  );
}
