import type { Content } from "@/data/content";
import { Section, SectionHeader, Lattice, Cell } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/motion";

/**
 * Company profile page 09 — Industrial Intelligence Applications. Four
 * categories, each told as Problem → Technology → Outcome rather than a list
 * of features. Deliberately carries no impact figures (brief non-negotiable
 * #5: never fabricate quantitative impact).
 */
export function ApplicationsSection({ c }: { c: Content }) {
  const t = c.ui.applications;

  return (
    <Section id="applications" tone="deep">
      <SectionHeader tone="deep" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <RevealGroup>
        <Lattice cols={4} tone="deep" className="mt-16">
          {c.applications.map((app) => (
            <RevealItem key={app.index} surface="bg-deep">
              <Cell tone="deep" className="flex h-full flex-col">
                <p className="type-eyebrow text-accent-on-deep">{app.index}</p>
                <h3 className="mt-5 type-item text-on-deep">{app.title}</h3>

                <dl className="mt-8 flex flex-1 flex-col gap-6 text-sm leading-relaxed">
                  <div>
                    <dt className="type-eyebrow text-on-deep-muted/80">{t.problem}</dt>
                    <dd className="mt-2 text-on-deep-muted">{app.problem}</dd>
                  </div>
                  <div>
                    <dt className="type-eyebrow text-on-deep-muted/80">{t.technology}</dt>
                    <dd className="mt-3">
                      <ul className="flex flex-wrap gap-2">
                        {app.technology.map((tech) => (
                          <li
                            key={tech}
                            className="border border-line-on-deep px-2.5 py-1 text-xs text-on-deep"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div className="mt-auto border-t border-line-on-deep pt-6">
                    <dt className="type-eyebrow text-accent-on-deep">{t.outcome}</dt>
                    <dd className="mt-2 text-on-deep">{app.outcome}</dd>
                  </div>
                </dl>
              </Cell>
            </RevealItem>
          ))}
        </Lattice>
      </RevealGroup>
    </Section>
  );
}
