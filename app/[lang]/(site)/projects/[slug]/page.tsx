import { notFound } from "next/navigation";
import { enContent, getProject } from "@/data/content";
import { pageContext, pageMetadata } from "@/lib/page";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeader, Lattice, Cell, Eyebrow } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { ProjectCard, StageBadge } from "@/components/projects/ProjectCard";
import { ProjectWalkthrough } from "@/components/projects/ProjectWalkthrough";
import { ProjectRecord } from "@/components/projects/ProjectRecord";
import { ProjectFilm } from "@/components/projects/ProjectFilm";
import { AnnotatedImage } from "@/components/AnnotatedImage";
import { CountUp, Reveal, RevealGroup, RevealItem } from "@/components/motion";

type Params = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return enContent.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const { lang } = await pageContext(params);
  const project = getProject(lang, slug);
  if (!project) return {};
  return pageMetadata(lang, `/projects/${slug}`, project.title, project.summary);
}

/**
 * Project case study. Built to make a PoC or pilot legible to an industrial
 * buyer in one scroll: stage and proof points up front, then the problem,
 * what the project sets out to do, how it works step by step, how each
 * requirement maps to a MINERVA capability, and what was put on site.
 */
export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const { lang, c } = await pageContext(params);
  const project = getProject(lang, slug);
  if (!project) notFound();


  const t = c.ui.project;
  const others = c.projects.filter((p) => p.slug !== project.slug);
  const capabilityLabels = project.capabilities
    .map((id) => c.capabilities.find((cap) => cap.id === id)?.label)
    .filter(Boolean);

  return (
    <>
      <PageHero
        tone="deep"
        eyebrow={project.program}
        title={project.title}
        lead={project.summary}
        homeLabel={c.ui.common.home}
        breadcrumb={[
          { label: t.breadcrumb, href: "/projects" },
          { label: project.shortTitle, href: `/projects/${project.slug}` },
        ]}
        media={
          project.image ? (
            <div className="aspect-[4/3] overflow-hidden bg-deep-soft">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.image.src} alt={project.image.alt} className="h-full w-full object-cover" />
            </div>
          ) : (
            <dl className="border-t border-line-on-deep">
              {project.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line-on-deep py-4 text-sm">
                  <dt className="type-eyebrow text-on-deep-muted">{f.label}</dt>
                  <dd className="text-on-deep">{f.value}</dd>
                </div>
              ))}
            </dl>
          )
        }
      >
        <div className="mt-10">
          <StageBadge project={project} tone="deep" />
        </div>
      </PageHero>

      {/* ── Proof points ─────────────────────────────────────────── */}
      <section className="border-b border-line-on-deep bg-deep text-on-deep">
        <RevealGroup className="mx-auto grid max-w-7xl grid-cols-1 gap-px bg-line-on-deep sm:grid-cols-3">
          {project.highlights.map((h) => (
            <RevealItem key={h.label} surface="bg-deep" className="px-6 py-10 lg:px-10">
              <p className="type-stat text-on-deep">
                <CountUp value={h.value} />
              </p>
              <p className="mt-4 text-on-deep-muted">{h.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {project.film && <ProjectFilm film={project.film} c={c} lang={lang} />}

      {/* ── Facts + challenge ────────────────────────────────────── */}
      <Section tone="light">
        <div className="grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-[22rem_1fr]">
          <Reveal>
            <Eyebrow>{t.keyFacts}</Eyebrow>
            <dl className="mt-6 border-t border-line">
              {project.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4 text-sm">
                  <dt className="type-eyebrow text-ink-subtle">{f.label}</dt>
                  <dd className="text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div>
            <Eyebrow>{t.challenge}</Eyebrow>
            <RevealGroup className="mt-6 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-3">
              {project.challenges.map((item, i) => (
                <RevealItem key={item.title} surface="bg-surface" className="p-6">
                  <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 text-lg">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.description}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Section>

      <ProjectRecord project={project} c={c} />

      {/* ── Objectives ───────────────────────────────────────────── */}
      <Section tone="alt">
        <SectionHeader eyebrow={project.objectivesLabel} title={project.shortTitle} align="start" />
        <RevealGroup>
          {/* Column count follows the item count so the lattice never ends in an empty cell. */}
          <Lattice
            cols={project.objectives.length === 4 ? 4 : 3}
            className={project.objectives.length === 5 ? "mt-12 lg:grid-cols-5" : "mt-12"}
          >
            {project.objectives.map((item) => (
              <RevealItem key={item.title} surface="bg-surface">
                <Cell className="h-full">
                  <span aria-hidden className="block h-0.5 w-8 bg-signal" />
                  <h3 className="mt-6 text-lg">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.description}</p>
                </Cell>
              </RevealItem>
            ))}
          </Lattice>
        </RevealGroup>
      </Section>

      {/* ── How it works ─────────────────────────────────────────── */}
      <Section tone="light">
        <SectionHeader eyebrow={t.howItWorks} title={t.howItWorksTitle} align="start" />
        {project.howItWorks ? (
          <>
            <Reveal className="mt-12">
              <AnnotatedImage image={project.howItWorks} />
            </Reveal>
            <RevealGroup as="ol" className="mt-14 grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
              {project.pipeline.map((step) => (
                <RevealItem as="li" key={step.step} className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-line py-6">
                  <span className="font-orbitron text-3xl leading-none text-accent">{step.step}</span>
                  <div>
                    <h3 className="text-lg text-ink-strong">{step.label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.description}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </>
        ) : (
          <Reveal className="mt-12">
            <ProjectWalkthrough slug={project.slug} steps={project.pipeline} label={t.howItWorks} iso={c.ui.iso} />
          </Reveal>
        )}
      </Section>

      {/* ── Solution fit ─────────────────────────────────────────── */}
      {project.fit && (
        <Section tone="alt">
          <SectionHeader eyebrow={t.fitEyebrow} title={t.fitTitle} align="start" />
          <Reveal className="mt-12">
            <div className="-mx-6 overflow-x-auto px-6 lg:mx-0 lg:px-0">
              <table className="w-full min-w-[42rem] border-collapse bg-surface text-left text-sm">
                <thead>
                  <tr className="border-b border-line-strong">
                    {[t.requirement, t.capability, t.how].map((h) => (
                      <th key={h} scope="col" className="type-eyebrow px-5 py-4 font-semibold text-ink-subtle">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {project.fit.map((row) => (
                    <tr key={row.requirement} className="border-b border-line transition-colors hover:bg-surface-alt">
                      <td className="px-5 py-4 text-ink">{row.requirement}</td>
                      <td className="px-5 py-4 font-medium text-ink-strong">{row.capability}</td>
                      <td className="px-5 py-4 text-ink-muted">{row.how}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Section>
      )}

      {/* ── Capabilities, stack, partners ────────────────────────── */}
      <Section tone={project.fit ? "light" : "alt"}>
        <RevealGroup className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <RevealItem>
            <Eyebrow>{t.capabilitiesEyebrow}</Eyebrow>
            <ul className="mt-6 space-y-3">
              {capabilityLabels.map((label) => (
                <li key={label} className="flex items-center gap-3 text-ink-strong">
                  <span
                    aria-hidden
                    className={project.stage === "Pilot" ? "h-2.5 w-2.5 bg-accent-green" : "h-2.5 w-2.5 bg-accent"}
                  />
                  {label}
                </li>
              ))}
            </ul>
          </RevealItem>
          <RevealItem>
            <Eyebrow>{t.techStack}</Eyebrow>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li key={tech} className="border border-line px-3 py-1.5 text-[0.8125rem] text-ink">
                  {tech}
                </li>
              ))}
            </ul>
          </RevealItem>
          {project.built ? (
            <RevealItem>
              <Eyebrow>{t.built}</Eyebrow>
              <ul className="mt-6 border-t border-line">
                {project.built.map((b) => (
                  <li key={b} className="border-b border-line py-3 text-sm text-ink-strong">
                    {b}
                  </li>
                ))}
              </ul>
              {project.handedOver && (
                <>
                  <Eyebrow className="mt-10">{t.handedOver}</Eyebrow>
                  <ul className="mt-6 border-t border-line">
                    {project.handedOver.map((h) => (
                      <li key={h} className="border-b border-line py-3 text-sm text-ink-strong">
                        {h}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </RevealItem>
          ) : (
            project.partners.length > 0 && (
              <RevealItem>
                <Eyebrow>{t.partners}</Eyebrow>
                <ul className="mt-6 border-t border-line">
                  {project.partners.map((p) => (
                    <li key={p} className="border-b border-line py-3 text-ink-strong">
                      {p}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            )
          )}
        </RevealGroup>

        {project.scopeNote && (
          <Reveal className="mt-14 border-l-2 border-accent py-1 pl-6">
            <p className="type-eyebrow text-ink-subtle">{t.scopeNote}</p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">{project.scopeNote}</p>
          </Reveal>
        )}
      </Section>

      {/* ── Gallery ──────────────────────────────────────────────── */}
      {project.gallery && project.gallery.length > 0 && (
        <Section tone="alt">
          <Eyebrow>{t.gallery}</Eyebrow>
          <RevealGroup className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
            {project.gallery.map((img) => (
              <RevealItem key={img.src} className="aspect-[4/3] overflow-hidden bg-surface-sunken">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} className="h-full w-full object-cover" />
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      )}

      {/* ── More projects ────────────────────────────────────────── */}
      <Section tone="deep">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader tone="deep" eyebrow={t.related} title={c.ui.projectsPage.title} align="start" />
          <Action href="/contact" variant="accent">
            {t.discuss}
          </Action>
        </div>
        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {others.map((p) => (
            <RevealItem key={p.slug}>
              <ProjectCard project={p} c={c} tone="deep" />
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </>
  );
}
