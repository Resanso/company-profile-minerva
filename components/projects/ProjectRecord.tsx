import type { Content } from "@/data/content";
import type { Project } from "@/data/en/projects";
import { Section } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { cn } from "@/lib/utils";
import { LoopVideo } from "@/components/ui/loop-video";

/**
 * The project record: who was involved (every logo with its role), the dated
 * timeline, and the result against the agreed KPI logbook. Renders only the
 * parts a project actually has.
 */
export function ProjectRecord({ project, c }: { project: Project; c: Content }) {
  const t = c.ui.project;
  const { parties, timeline, results, video } = project;
  if (!parties && !timeline && !results) return null;

  return (
    <>
      {(parties || timeline) && (
        <Section tone="light" className="border-t border-line">
          <div className={cn("grid grid-cols-1 gap-16", video ? "lg:grid-cols-[15rem_1.3fr_1fr] lg:gap-12 xl:gap-16" : "lg:grid-cols-[1.3fr_1fr]")}>
            {video && (
              <figure className="mx-auto w-full max-w-[18rem] lg:max-w-none">
                <div className="aspect-[9/16] overflow-hidden bg-deep">
                  <LoopVideo src={video.src} webm={video.webm} poster={video.poster} />
                </div>
                <figcaption className="mt-3 text-xs leading-snug text-ink-muted">{t.videoCaption}</figcaption>
              </figure>
            )}
            {parties && (
              <div>
                <p className="type-eyebrow text-accent">{t.partiesEyebrow}</p>
                <RevealGroup as="ul" className="mt-6">
                  {parties.map((p) => (
                    <RevealItem
                      as="li"
                      key={p.name}
                      className="grid grid-cols-[7rem_1fr] items-center gap-6 border-t border-line py-5 sm:grid-cols-[9rem_1fr]"
                    >
                      <div className="flex h-10 items-center">
                        {p.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.logo} alt={p.name} className="max-h-10 max-w-full object-contain grayscale" />
                        ) : (
                          <span className="text-sm font-semibold text-ink-strong">{p.name}</span>
                        )}
                      </div>
                      <div>
                        {p.logo && <p className="text-sm font-medium text-ink-strong">{p.name}</p>}
                        <p className="text-sm leading-snug text-ink-muted">{p.role}</p>
                      </div>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            )}

            {timeline && (
              <div>
                <p className="type-eyebrow text-ink-subtle">{t.timelineEyebrow}</p>
                <RevealGroup as="ol" className="mt-6">
                  {timeline.map((m) => (
                    <RevealItem
                      as="li"
                      key={m.date}
                      className="grid grid-cols-[6.5rem_1fr] gap-x-6 border-t border-line py-4"
                    >
                      <span className={cn("font-mono text-sm", m.highlight ? "text-accent" : "text-ink-muted")}>
                        {m.date}
                      </span>
                      <span className={cn(m.highlight ? "font-semibold text-ink-strong" : "text-ink-strong")}>
                        {m.label}
                      </span>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            )}
          </div>
        </Section>
      )}

      {results && (
        <Section id="results" tone="deep">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <p className="type-eyebrow text-accent-on-deep">{t.resultsEyebrow}</p>
              <p className="mt-6 font-orbitron text-7xl leading-none tracking-wide text-teal md:text-8xl">
                {results.verdict}
              </p>
              <p className="type-lead mt-8 max-w-md text-on-deep">{t.resultsTitle}</p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-on-deep-muted">{results.summary}</p>
            </Reveal>

            <Reveal>
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-line-on-deep">
                    {[t.kpiGroup, t.kpiMeasured, t.kpiResult].map((h, i) => (
                      <th
                        key={h}
                        scope="col"
                        className={cn("type-eyebrow py-3 font-semibold text-on-deep-muted", i === 2 && "text-right")}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.rows.map((row) => (
                    <tr key={row.id} className="border-b border-line-on-deep">
                      <td className="py-4 pr-4 font-mono text-sm text-teal">{row.id}</td>
                      <td className="py-4 pr-4 text-on-deep">{row.measured}</td>
                      <td className="py-4 text-right font-mono text-on-deep">
                        {row.result}
                        {row.note && <span className="text-teal"> *</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-5 text-sm text-on-deep-muted">{results.footnote}</p>
            </Reveal>
          </div>
        </Section>
      )}
    </>
  );
}
