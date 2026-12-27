import Image from "next/image";
import type { Content } from "@/data/content";
import { Action } from "@/components/ui/action";
import { StageBadge } from "@/components/projects/ProjectCard";
import { CountUp, ImageReveal, Reveal, RevealGroup, RevealItem } from "@/components/motion";

/**
 * The lead project as evidence rather than a card: one wide field photo, the
 * measured results, and the project record (role, owner, site, network,
 * scope) as a ruled table. Every figure comes from data/en/projects.ts.
 */
export function FeaturedProject({ c, project }: { c: Content; project: Content["projects"][number] }) {
  return (
    <article>
      {project.image && (
        <ImageReveal className="aspect-[4/3] bg-deep-soft sm:aspect-[16/9] lg:aspect-[21/9]">
          <Image src={project.image.src} alt={project.image.alt} fill loading="eager" fetchPriority="low" sizes="(min-width: 1440px) 1360px, 100vw" className="object-cover object-[50%_45%]" />
        </ImageReveal>
      )}
      <div className="type-eyebrow flex flex-wrap justify-between gap-x-10 gap-y-2 border-b border-line-on-deep py-4 text-on-deep-muted">
        <span>{project.program}</span>
        <span>{project.sector}</span>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-12 md:mt-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <StageBadge project={project} tone="deep" />
          <h3 className="mt-6 max-w-[16ch] text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.06] tracking-[-0.035em] text-on-deep">{project.title}</h3>
          <p className="mt-6 max-w-xl leading-relaxed text-on-deep-muted">{project.summary}</p>
          <Action href={`/projects/${project.slug}`} variant="light" arrow className="mt-10">
            {c.ui.common.readCaseStudy}
          </Action>
        </Reveal>

        <div className="lg:col-span-7">
          <RevealGroup className="grid grid-cols-1 border-t border-line-on-deep sm:grid-cols-3 sm:divide-x sm:divide-line-on-deep">
            {project.highlights.map((h) => (
              <RevealItem key={h.label} className="flex items-baseline gap-6 border-b border-line-on-deep py-5 sm:block sm:px-6 sm:py-7 sm:first:pl-0">
                <p className="type-stat w-28 shrink-0 text-on-deep sm:w-auto">
                  <CountUp value={h.value} />
                </p>
                <p className="text-sm leading-snug text-on-deep-muted sm:mt-5">{h.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal>
            <dl>
              {project.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[8.5rem_1fr] gap-6 border-b border-line-on-deep py-4 sm:grid-cols-[13rem_1fr]">
                  <dt className="type-eyebrow pt-1 text-on-deep-muted">{f.label}</dt>
                  <dd className="text-[0.9375rem] leading-snug text-on-deep">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
