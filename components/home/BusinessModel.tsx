import type { Content } from "@/data/content";
import { Section, SectionHeader } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { DrawLine, Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Which lifecycle stages (0–4) each revenue stream runs through, in stream
 * order: engineering returns for the expansion; software and services start
 * once a system is in operation.
 */
const SPANS = [
  [true, true, true, false, true],
  [false, false, false, true, true],
  [false, false, false, true, true],
];

const two = (i: number) => String(i + 1).padStart(2, "0");

/**
 * "Business model": three revenue streams as ruled columns whose rows line up
 * (subgrid), then the five-stage engagement lifecycle with the streams drawn
 * under the stages where they apply, then a closing line and CTA. Copy in
 * data/{en,id}/business.ts.
 */
export function BusinessModel({ c, index }: { c: Content; index?: string }) {
  const b = c.businessModel;
  const l = b.lifecycle;

  return (
    <Section id="business-model" tone="light">
      <SectionHeader index={index} eyebrow={b.eyebrow} title={b.title} lead={b.lead} />

      {/* ── Revenue streams ─────────────────────────────────────── */}
      <div className="relative mt-16 md:mt-24">
        <DrawLine axis="x" className="absolute left-0 top-[5px] hidden h-px w-full bg-line-strong lg:block" />
        <RevealGroup as="ol" className="grid grid-cols-1 gap-y-16 lg:grid-cols-3 lg:grid-rows-[repeat(6,auto)] lg:gap-x-12 lg:gap-y-0">
          {b.streams.map((s, i) => (
            <RevealItem
              as="li"
              key={s.name}
              className="relative grid border-t border-line-strong pt-6 lg:row-span-6 lg:grid-rows-subgrid lg:border-0 lg:pt-10"
            >
              <span aria-hidden className="absolute left-0 top-0 hidden h-[11px] w-[11px] bg-accent lg:block" />
              <div>
                <p className="type-eyebrow text-ink-strong">
                  <span className="text-accent">{two(i)}</span>
                  <span className="px-2 text-ink-subtle">/</span>
                  {s.name}
                </p>
                <p className="type-eyebrow mt-2 text-ink-subtle">{s.revenue}</p>
              </div>
              <h3 className="type-title mt-8 max-w-[18ch] text-ink-strong lg:mt-12">{s.title}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-ink-muted">{s.text}</p>

              <div className="mt-10">
                <p className="type-eyebrow text-ink-subtle">{b.labels.receive}</p>
                <ul className="mt-4 border-t border-line">
                  {s.receive.map((r) => (
                    <li key={r} className="border-b border-line py-3 leading-snug text-ink-strong">
                      {r}
                    </li>
                  ))}
                </ul>
                {s.products.length > 0 && (
                  <>
                    <p className="type-eyebrow mt-8 text-ink-subtle">{b.labels.products}</p>
                    <dl className="mt-4 border-t border-line">
                      {s.products.map((p) => (
                        <div key={p.name} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-3 border-b border-line py-3">
                          <dt className="font-minerva text-sm text-ink-strong">{p.name}</dt>
                          <dd className="text-sm leading-snug text-ink-muted">{p.note}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                )}
              </div>

              <div className="mt-10">
                <p className="type-eyebrow text-ink-subtle">{b.labels.structure}</p>
                <p className="mt-3 max-w-md leading-relaxed text-ink">{s.structure}</p>
              </div>
              <div className="mt-8">
                <p className="type-eyebrow text-ink-subtle">{b.labels.role}</p>
                <p className="mt-3 max-w-md leading-relaxed text-ink">{s.role}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      {/* ── Engagement lifecycle ────────────────────────────────── */}
      <div className="mt-24 border-t border-line-strong pt-4 md:mt-36">
        <p className="type-eyebrow text-accent">{l.eyebrow}</p>
        <Reveal className="mt-10 grid grid-cols-1 gap-x-12 gap-y-6 lg:grid-cols-12">
          <h3 className="type-title max-w-[22ch] text-ink-strong lg:col-span-8">{l.title}</h3>
          <p className="max-w-md leading-relaxed text-ink-muted lg:col-span-4">{l.lead}</p>
        </Reveal>

        <RevealGroup as="ol" className="mt-12 grid grid-cols-1 md:mt-16 lg:grid-cols-5">
          {l.stages.map((s, i) => {
            const last = i === l.stages.length - 1;
            return (
              <RevealItem as="li" key={s.name} className="relative pb-10 pl-10 lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-10">
                {/* Connector to the next stage, ending in an arrowhead. */}
                {!last && (
                  <>
                    <DrawLine axis="y" delay={i * 0.12} className="absolute bottom-1 left-[5px] top-4 w-px bg-line-strong lg:hidden" />
                    <DrawLine axis="x" delay={i * 0.12} className="absolute left-[19px] right-2 top-[5px] hidden h-px bg-line-strong lg:block" />
                    <span
                      aria-hidden
                      className="absolute bottom-1 left-[2px] h-[7px] w-[7px] rotate-[135deg] border-r border-t border-ink-subtle lg:bottom-auto lg:left-auto lg:right-2 lg:top-[2px] lg:rotate-45"
                    />
                  </>
                )}
                <span aria-hidden className="absolute left-0 top-0 h-[11px] w-[11px] bg-accent" />
                <p className="type-eyebrow text-ink-subtle">{two(i)}</p>
                <h4 className="mt-3 text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.1] tracking-[-0.035em] text-ink-strong">{s.name}</h4>
                <p className="mt-3 max-w-sm leading-relaxed text-ink-muted">{s.text}</p>
                {/* Below lg the streams are listed per stage. */}
                <p className="type-eyebrow mt-4 text-accent lg:hidden">
                  {b.streams.filter((_, k) => SPANS[k][i]).map((x) => x.name).join(" + ")}
                </p>
              </RevealItem>
            );
          })}
        </RevealGroup>

        {/* Where each revenue stream applies, aligned to the stages above. */}
        <div className="mt-14 hidden lg:block">
          <p className="type-eyebrow text-ink-subtle">{b.labels.streams}</p>
          <ul className="mt-4 border-t border-line">
            {b.streams.map((s, k) => (
              <li key={s.name} className="relative grid grid-cols-5 border-b border-line py-4">
                <span className="sr-only">
                  {s.name}: {l.stages.filter((_, i) => SPANS[k][i]).map((x) => x.name).join(", ")}
                </span>
                {l.stages.map((stage, i) => {
                  const on = SPANS[k][i];
                  const first = on && !SPANS[k][i - 1];
                  return (
                    <span
                      key={stage.name}
                      aria-hidden
                      className={cn("relative h-10", first && "z-10")}
                    >
                      {on && <DrawLine axis="x" delay={0.1 + i * 0.12} className={cn("absolute bottom-0 left-0 h-[3px] w-full", k === 0 ? "bg-ink-strong" : k === 1 ? "bg-accent" : "bg-signal")} />}
                      {first && (
                        <span className="type-eyebrow absolute left-0 top-1 whitespace-nowrap text-ink-strong">
                          {i > 0 && k === 0 ? two(k) : `${two(k)} ${s.name}`}
                        </span>
                      )}
                    </span>
                  );
                })}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Closing ─────────────────────────────────────────────── */}
      <Reveal className="mt-24 grid grid-cols-1 gap-x-12 gap-y-8 border-t border-line-strong pt-10 md:mt-32 lg:grid-cols-12 lg:items-end">
        <h3 className="type-headline max-w-[20ch] text-ink-strong lg:col-span-8">{b.closing.title}</h3>
        <div className="lg:col-span-4">
          <p className="type-lead max-w-md text-ink-muted">{b.closing.text}</p>
          <Action href="/contact" variant="solid" arrow className="mt-8">
            {b.closing.cta}
          </Action>
        </div>
      </Reveal>
    </Section>
  );
}
