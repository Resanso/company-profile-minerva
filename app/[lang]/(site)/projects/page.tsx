import { pageContext, pageMetadata, type LangParams } from "@/lib/page";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeader } from "@/components/ui/section";
import { ProjectCard, RecognitionCard } from "@/components/projects/ProjectCard";
import { CapabilityMatrix } from "@/components/projects/CapabilityMatrix";
import { RevealGroup, RevealItem } from "@/components/motion";

export async function generateMetadata({ params }: LangParams) {
  const { lang, c } = await pageContext(params);
  return pageMetadata(lang, "/projects", c.ui.projectsPage.eyebrow, c.ui.projectsPage.lead);
}

/**
 * Projects hub — the proof that the platform works outside the lab: the
 * projects and the external recognition in one row, then the capability
 * matrix.
 */
export default async function ProjectsPage({ params }: LangParams) {
  const { c } = await pageContext(params);
  const t = c.ui.projectsPage;

  return (
    <>
      <PageHero
        tone="deep"
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.lead}
        breadcrumb={[{ label: c.ui.project.breadcrumb, href: "/projects" }]}
        homeLabel={c.ui.common.home}
      />

      <Section tone="deep" className="pt-0 md:pt-0">
        <RevealGroup className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {c.projects.map((project) => (
            <RevealItem key={project.slug}>
              <ProjectCard project={project} c={c} tone="deep" />
            </RevealItem>
          ))}
          <RevealItem>
            <RecognitionCard c={c} />
          </RevealItem>
        </RevealGroup>
      </Section>

      <Section id="capabilities" tone="light">
        <SectionHeader eyebrow={t.matrixEyebrow} title={t.matrixTitle} lead={t.matrixLead} align="start" />
        <div className="mt-14">
          <CapabilityMatrix c={c} />
        </div>
      </Section>

    </>
  );
}
