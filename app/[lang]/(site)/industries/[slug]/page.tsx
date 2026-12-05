import { notFound } from "next/navigation";
import { enContent } from "@/data/content";
import { pageContext, pageMetadata } from "@/lib/page";
import { fill } from "@/lib/i18n";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeader, Eyebrow } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { MaturityBadge } from "@/components/MaturityBadge";
import { SceneLoop } from "@/components/iso/SceneLoop";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { IndustriesSection } from "@/components/IndustriesSection";
import { DrawLine, Reveal, RevealGroup, RevealItem } from "@/components/motion";

type Params = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return enContent.industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const { lang, c } = await pageContext(params);
  const industry = c.industries.find((i) => i.slug === slug);
  if (!industry) return {};
  return pageMetadata(lang, `/industries/${slug}`, industry.name, industry.summary);
}

/**
 * Industry depth page: what makes the environment hard, how each MINERVA
 * capability answers a specific operational problem, what gets connected,
 * where it applies, and either the project already running here or the
 * path from a scoped PoC to deployment.
 */
export default async function IndustryPage({ params }: Params) {
  const { slug } = await params;
  const { c } = await pageContext(params);
  const industry = c.industries.find((i) => i.slug === slug);
  if (!industry) notFound();

  const t = c.ui.industry;
  const proven = (industry.projectSlugs ?? [])
    .map((s) => c.projects.find((p) => p.slug === s))
    .filter((p) => p !== undefined);

  return (
    <>
      <PageHero
        tone="deep"
        eyebrow={fill(t.eyebrow, { n: industry.index })}
        title={industry.name}
        lead={industry.summary}
        homeLabel={c.ui.common.home}
        breadcrumb={[
          { label: c.ui.industriesPage.eyebrow, href: "/industries" },
          { label: industry.name, href: `/industries/${industry.slug}` },
        ]}
        media={
          <SceneLoop
            kind="industry"
            id={industry.slug}
            steps={4}
            iso={c.ui.iso}
            theme="light"
            captions={industry.scene}
            className="bg-surface-alt"
            sceneClassName="aspect-[16/9]"
          />
        }
      >
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <MaturityBadge level={industry.status} c={c} tone="deep" />
          <span className="text-sm text-on-deep">{industry.application}</span>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {industry.capability.map((cap) => (
            <li key={cap} className="border border-line-on-deep px-3 py-1.5 text-xs text-on-deep-muted">
              {cap}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* ── Challenges ───────────────────────────────────────────── */}
      <Section tone="light">
        <SectionHeader eyebrow={t.challengesEyebrow} title={t.challengesTitle} align="start" />
        <RevealGroup className="mt-14 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-3">
          {industry.challenges.map((item, i) => (
            <RevealItem key={item.title} surface="bg-surface" className="p-8">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-5 text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* ── How MINERVA applies: problem → capability ────────────── */}
      <Section tone="alt">
        <SectionHeader eyebrow={t.approachEyebrow} title={t.approachTitle} align="start" />
        <RevealGroup className="mt-14 border-t border-line-strong">
          {industry.approach.map((row) => (
            <RevealItem
              key={row.capability}
              className="grid grid-cols-1 gap-4 border-b border-line py-8 md:grid-cols-[1fr_auto_1.4fr] md:items-center md:gap-10"
            >
              <div>
                <p className="type-eyebrow text-ink-subtle">{t.problem}</p>
                <p className="mt-2 text-lg text-ink-strong">{row.problem}</p>
              </div>
              <div className="flex items-center gap-3 md:flex-col md:gap-2">
                <DrawLine axis="x" className="h-px w-10 bg-accent md:hidden" />
                <span className="type-eyebrow whitespace-nowrap border border-accent bg-surface px-3 py-2 text-accent">
                  {row.capability}
                </span>
              </div>
              <div>
                <p className="type-eyebrow text-ink-subtle">{t.how}</p>
                <p className="mt-2 leading-relaxed text-ink">{row.how}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* ── Assets + use cases ───────────────────────────────────── */}
      <Section tone="light">
        <div className="grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <Eyebrow>{t.assetsEyebrow}</Eyebrow>
            <h2 className="type-title mt-5 font-light">{t.assetsTitle}</h2>
            <ul className="mt-8 flex flex-wrap gap-2">
              {industry.assets.map((a) => (
                <li key={a} className="border border-line bg-surface-alt px-3 py-2 text-sm text-ink">
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-l-2 border-accent pl-5 text-sm leading-relaxed text-ink-muted">{t.assetsNote}</p>
          </Reveal>

          <div>
            <Eyebrow>{t.useCasesEyebrow}</Eyebrow>
            <h2 className="type-title mt-5 font-light">{t.useCasesTitle}</h2>
            <RevealGroup className="mt-8 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3">
              {industry.useCases.map((u) => (
                <RevealItem key={u.title} surface="bg-surface" className="p-6">
                  <span aria-hidden className="block h-0.5 w-8 bg-signal" />
                  <h3 className="mt-5 text-lg">{u.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{u.description}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Section>

      {/* ── Proof, or where to start ─────────────────────────────── */}
      <Section tone="deep">
        {proven.length > 0 && (
          <div className="mb-20">
            <SectionHeader tone="deep" eyebrow={t.provenEyebrow} title={t.provenTitle} align="start" />
            <RevealGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {proven.map((p) => (
                <RevealItem key={p.slug}>
                  <ProjectCard project={p} c={c} tone="deep" />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        )}

        <SectionHeader tone="deep" eyebrow={t.startEyebrow} title={t.pathTitle} lead={industry.firstStep} align="start" />
        <RevealGroup className="mt-12 grid grid-cols-1 gap-px border border-line-on-deep bg-line-on-deep sm:grid-cols-2 lg:grid-cols-4">
          {t.path.map((step, i) => (
            <RevealItem key={step.title} surface="bg-deep" className="p-6">
              <p className="font-mono text-xs text-accent-on-deep">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 text-lg text-on-deep">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-on-deep-muted">{step.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <div className="mt-12">
          <Action href="/contact" variant="accent">
            {t.discuss}
          </Action>
        </div>
      </Section>

      {/* ── Other industries ─────────────────────────────────────── */}
      <div className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 pt-16 lg:px-10">
          <Eyebrow>{t.otherIndustries}</Eyebrow>
        </div>
        <IndustriesSection c={c} header={false} exclude={industry.slug} tone="light" />
      </div>
    </>
  );
}
