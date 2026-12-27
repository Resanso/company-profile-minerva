import type { Content } from "@/data/content";
import { Section, SectionHeader } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { ScopeFigure } from "@/components/home/ScopeFigure";
import { DrawLine, Reveal, RevealGroup, RevealItem } from "@/components/motion";

const two = (i: number) => String(i + 1).padStart(2, "0");

/**
 * "Business model", kept short for a buyer who skims: three parts (build, run,
 * support) with aligned rows, then the five-stage engagement lifecycle on a
 * dark panel (ScopeFigure shows the scope growing) with the CTA. Copy in
 * data/{en,id}/business.ts.
 */
export function BusinessModel({ c, index }: { c: Content; index?: string }) {
  const b = c.businessModel;
  const l = b.lifecycle;

  return (
    <Section id="business-model" tone="light">
      <SectionHeader index={index} eyebrow={b.eyebrow} title={b.title} lead={b.lead} />

      {/* ── What you buy, in three parts ────────────────────────── */}
      <RevealGroup as="ol" className="mt-16 grid grid-cols-1 gap-y-14 md:mt-20 lg:grid-cols-3 lg:grid-rows-[repeat(4,auto)] lg:gap-x-12 lg:gap-y-0">
        {b.streams.map((s, i) => (
          <RevealItem as="li" key={s.name} className="grid border-t border-line-strong pt-5 lg:row-span-4 lg:grid-rows-subgrid">
            <h3 className="type-title flex items-baseline justify-between text-ink-strong">
              {s.name}
              <span aria-hidden className="type-eyebrow text-accent">{two(i)}</span>
            </h3>
            <p className="type-lead mt-4 max-w-sm text-ink-muted">{s.text}</p>
            <ul className="mt-8 border-t border-line">
              {s.points.map((p) => (
                <li key={p} className="border-b border-line py-3 leading-snug text-ink-strong">
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-snug text-ink-strong">
              <span className="type-eyebrow mb-2 block text-ink-subtle">{b.payLabel}</span>
              {s.pay}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>

      {/* ── Engagement lifecycle ────────────────────────────────── */}
      <div className="-mx-6 mt-24 bg-deep px-6 pb-14 pt-5 text-on-deep md:mt-36 lg:mx-0 lg:px-10 lg:pb-16 lg:pt-8">
        <p className="type-eyebrow text-accent-on-deep">{l.eyebrow}</p>
        <Reveal className="mt-10">
          <h3 className="type-title max-w-[22ch] text-on-deep">{l.title}</h3>
        </Reveal>

        <RevealGroup as="ol" className="mt-12 grid grid-cols-1 md:mt-20 lg:grid-cols-5">
          {l.stages.map((s, i) => (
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
              <ScopeFigure stage={i} className="col-start-1 row-span-3 row-start-1 w-full lg:my-10 lg:w-28 xl:my-12 xl:w-36" />
              <h4 className="type-item col-start-2 mt-3 text-on-deep lg:mt-0">{s.name}</h4>
              <p className="col-start-2 mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-on-deep-muted">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Action href="/contact" variant="light" arrow className="mt-6 lg:mt-14">
          {l.cta}
        </Action>
      </div>
    </Section>
  );
}
