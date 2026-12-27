import type { Content } from "@/data/content";
import { Section, SectionHeader } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { ScopeFigure } from "@/components/home/ScopeFigure";
import { DrawLine, Reveal, RevealGroup, RevealItem } from "@/components/motion";

const two = (i: number) => String(i + 1).padStart(2, "0");

/**
 * "How we work" and the business model in one band, kept short for a buyer who
 * skims: the five stages of an engagement (ScopeFigure shows the scope
 * growing), then the three things a client pays for, then the CTA. Copy in
 * data/{en,id}/business.ts.
 */
export function BusinessModel({ c, index }: { c: Content; index?: string }) {
  const b = c.businessModel;

  return (
    <Section id="business-model" tone="deep">
      <SectionHeader tone="deep" index={index} eyebrow={b.eyebrow} title={b.title} lead={b.lead} />

      {/* ── The engagement, stage by stage ──────────────────────── */}
      <RevealGroup as="ol" className="mt-14 grid grid-cols-1 md:mt-20 lg:grid-cols-5">
        {b.stages.map((s, i) => (
          <RevealItem
            as="li"
            key={s.name}
            className="relative grid grid-cols-[5.5rem_1fr] gap-x-6 border-t border-line-on-deep py-8 lg:block lg:border-l lg:px-5 lg:pb-2 lg:pt-5 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
          >
            {/* The path from stage to stage, drawn along the top rule. */}
            <DrawLine axis="x" delay={0.2 + i * 0.25} className="absolute -top-px left-0 hidden h-px w-full bg-accent-on-deep lg:block" />
            <p className="type-eyebrow col-start-2 row-start-1 text-on-deep-muted lg:min-h-8 xl:min-h-0">
              <span className="text-accent-on-deep">{two(i)}</span>
              <span className="px-2">/</span>
              {s.scope}
            </p>
            <ScopeFigure stage={i} className="col-start-1 row-span-3 row-start-1 w-full lg:my-10 lg:w-28 xl:w-36" />
            <h3 className="type-item col-start-2 mt-3 text-on-deep lg:mt-0">{s.name}</h3>
            <p className="col-start-2 mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-on-deep-muted">{s.text}</p>
          </RevealItem>
        ))}
      </RevealGroup>

      {/* ── What the client pays for ────────────────────────────── */}
      <Reveal className="mt-14 border-t border-line-on-deep pt-5 md:mt-20">
        <h3 className="type-eyebrow text-on-deep-muted">{b.payLabel}</h3>
        <dl className="mt-6">
          {b.parts.map((p) => (
            <div key={p.name} className="grid grid-cols-1 gap-x-10 gap-y-2 border-t border-line-on-deep py-5 md:grid-cols-12 md:items-baseline">
              <dt className="type-item text-on-deep md:col-span-2">{p.name}</dt>
              <dd className="leading-snug text-on-deep-muted md:col-span-6">{p.text}</dd>
              <dd className="leading-snug text-on-deep md:col-span-4">{p.pay}</dd>
            </div>
          ))}
        </dl>
        <Action href="/contact" variant="light" arrow className="mt-8">
          {b.cta}
        </Action>
      </Reveal>
    </Section>
  );
}
