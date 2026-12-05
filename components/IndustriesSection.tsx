import { ArrowRight } from "lucide-react";
import type { Content } from "@/data/content";
import { Link } from "@/components/ui/link";
import { Section, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/motion";
import { MaturityBadge } from "@/components/MaturityBadge";
import { cn } from "@/lib/utils";

/**
 * Real MINERVA screens per sector (anonymised FLUX screens on demo data, and
 * the ARGUS kit from the IntegrateX trial). Each carries its app's status line.
 */
const SCREENS: Record<string, { src: string; pos?: string; app: "ARGUS" | "FLUX" }> = {
  manufacturing: { src: "/minerva/flux-pm2.webp", pos: "object-top", app: "FLUX" },
  "mining-metals": { src: "/minerva/flux-twin.webp", app: "FLUX" },
  "aviation-mro": { src: "/demoday/cabin-camera.jpg", app: "ARGUS" },
  "energy-utilities": { src: "/minerva/flux-energy-blur.webp", pos: "object-top", app: "FLUX" },
  fmcg: { src: "/minerva/flux-sim.webp", app: "FLUX" },
  "ports-logistics": { src: "/minerva/flux-ai.webp", pos: "object-top", app: "FLUX" },
};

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
          eyebrow={c.ui.home.industries.eyebrow}
          title={c.ui.home.industries.title}
          lead={c.ui.home.industries.lead}
        />
      )}

      <RevealGroup className={cn("grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3", header && "mt-16")}>
        {items.map((industry) => {
          const proven = (industry.projectSlugs ?? [])
            .map((slug) => c.projects.find((p) => p.slug === slug))
            .filter((p) => p !== undefined);

          return (
            <RevealItem key={industry.slug} className="h-full">
              <article className="group relative flex h-full flex-col border border-line-strong bg-surface transition-colors hover:border-ink-strong">
                <figure className="relative border-b border-line bg-deep">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={SCREENS[industry.slug]?.src ?? "/minerva/flux-twin.webp"}
                      alt=""
                      loading="lazy"
                      className={cn("h-full w-full object-cover", SCREENS[industry.slug]?.pos ?? "object-center")}
                    />
                  </div>
                  <figcaption className="flex h-9 items-center justify-between gap-3 border-t border-white/10 px-4 font-mono text-[0.6875rem] text-on-deep-muted">
                    <span className="font-minerva text-xs tracking-wider text-on-deep">{SCREENS[industry.slug]?.app ?? "FLUX"}</span>
                    <span className="truncate">
                      {SCREENS[industry.slug]?.app === "ARGUS" ? c.ui.minerva.argusDemo.status : c.ui.minerva.fluxDemo.status}
                    </span>
                  </figcaption>
                  <p className="type-eyebrow absolute left-0 top-0 bg-surface px-3 py-2 text-[0.6875rem] text-accent">
                    {industry.index}
                  </p>
                </figure>

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  {industry.status !== "target" && <MaturityBadge level={industry.status} c={c} className="mb-5 self-start" />}
                  <h3 className="text-xl">
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {industry.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm font-medium text-ink-strong">{industry.application}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{industry.problem}</p>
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
                    <span className="flex items-center gap-2 text-[0.9375rem] font-semibold text-accent">
                      {c.ui.industry.explore}
                      <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </article>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
