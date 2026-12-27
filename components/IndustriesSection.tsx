import { ArrowRight } from "lucide-react";
import type { Content } from "@/data/content";
import { Link } from "@/components/ui/link";
import { Section, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/motion";
import { SceneLoop } from "@/components/iso/SceneLoop";
import { MaturityBadge } from "@/components/MaturityBadge";
import { cn } from "@/lib/utils";

/**
 * Sectors (company profile Dec 2026). Six sectors, each graded honestly:
 * proven in a project, working prototype, or target sector. A target sector
 * must never suggest a project exists. Industries where a project already
 * runs link straight to it.
 *
 * The whole card is clickable via a stretched title link; the "proven here"
 * link sits above it (z-10) so links never nest.
 */
export function IndustriesSection({
  c,
  header = true,
  exclude,
  tone = "alt",
}: {
  c: Content;
  /** The /industries page supplies its own hero, so it hides this header. */
  header?: boolean;
  /** Slug to leave out (the current industry on a detail page). */
  exclude?: string;
  tone?: "light" | "alt";
}) {
  const t = c.ui.industriesPage;
  const items = c.industries.filter((i) => i.slug !== exclude);

  return (
    <Section id="industries" tone={tone}>
      {header && (
        <SectionHeader
          index="06"
          eyebrow={c.ui.home.industries.eyebrow}
          title={c.ui.home.industries.title}
          lead={c.ui.home.industries.lead}
        />
      )}

      <RevealGroup className={cn("grid grid-cols-1 gap-px border border-line-strong bg-line-strong md:grid-cols-2 lg:grid-cols-3", header && "mt-14 md:mt-20")}>
        {items.map((industry) => {
          const proven = (industry.projectSlugs ?? [])
            .map((slug) => c.projects.find((p) => p.slug === slug))
            .filter((p) => p !== undefined);

          return (
            <RevealItem key={industry.slug} surface="bg-surface">
              <article className="group relative flex h-full flex-col bg-surface transition-colors duration-300 hover:bg-surface-alt">
                <div className="relative overflow-hidden border-b border-line bg-surface">
                  <SceneLoop
                    kind="industry"
                    id={industry.slug}
                    steps={4}
                    iso={c.ui.iso}
                    interval={3000}
                    theme="light"
                    captions={industry.scene}
                    sceneClassName="aspect-[16/9]"
                  />
                  <p className="type-eyebrow absolute left-0 top-0 bg-surface px-3 py-2 text-[0.6875rem] text-accent">
                    {industry.index}
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  {industry.status !== "target" && <MaturityBadge level={industry.status} c={c} className="mb-5 self-start" />}
                  <h3 className="text-[clamp(1.5rem,2vw,1.875rem)] leading-[1.1] tracking-[-0.035em]">
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {industry.name}
                    </Link>
                  </h3>
                  <p className="mt-4 text-ink-strong">{industry.application}</p>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{industry.problem}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {industry.capability.slice(0, 3).map((cap) => (
                      <li key={cap} className="border border-line px-2.5 py-1 text-xs text-ink">
                        {cap}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col gap-4 pt-8">
                    {proven.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/projects/${p.slug}`}
                        className="relative z-10 inline-flex items-center gap-2 self-start text-sm text-accent transition-colors hover:text-accent-hover"
                      >
                        <span aria-hidden className="h-2 w-2 bg-accent" />
                        <span className="type-eyebrow">{t.proven}</span>
                        <span className="text-ink-strong">· {p.shortTitle}</span>
                      </Link>
                    ))}
                    <span className="flex items-center gap-2 text-[0.9375rem] font-medium text-ink-strong">
                      {c.ui.industry.explore}
                      <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </article>
            </RevealItem>
          );
        })}
        {/* Five sectors on a detail page: close the last lattice cell. */}
        {items.length % 2 === 1 && <div aria-hidden className="hidden bg-surface md:block" />}
      </RevealGroup>
    </Section>
  );
}
