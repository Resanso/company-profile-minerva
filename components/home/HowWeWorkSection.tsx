import type { Content } from "@/data/content";
import { Section, SectionHeader } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { DrawLine, RevealGroup, RevealItem, Reveal } from "@/components/motion";

/**
 * "How we work with you": the engagement path (site assessment → scoped PoC
 * → validation → scale, shared with the industry pages) as one drawn line —
 * horizontal from lg, vertical below — then what the client receives.
 */
export function HowWeWorkSection({ c }: { c: Content }) {
  const t = c.ui.home.engage;
  const handedOver = c.projects.find((p) => p.handedOver?.length)?.handedOver ?? [];

  return (
    <Section tone="deep" id="how-we-work">
      <SectionHeader tone="deep" index="04" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <div className="relative mt-16 md:mt-24">
        <DrawLine axis="x" className="absolute left-0 top-[5px] hidden h-px w-full bg-on-deep-muted/60 lg:block" />
        <DrawLine axis="y" className="absolute left-[5px] top-0 h-full w-px bg-on-deep-muted/60 lg:hidden" />
        <RevealGroup as="ol" className="grid grid-cols-1 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
          {c.ui.industry.path.map((step, i) => (
            <RevealItem as="li" key={step.title} className="relative pl-10 lg:pl-0 lg:pt-12">
              <span
                aria-hidden
                className="absolute left-0 top-0 h-[11px] w-[11px] bg-accent-on-deep"
              />
              <p className="type-eyebrow text-on-deep-muted">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 text-[clamp(1.5rem,2.2vw,2rem)] tracking-[-0.035em] text-on-deep">{step.title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-on-deep-muted">{step.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <Reveal className="mt-20 grid grid-cols-1 gap-x-12 gap-y-10 border-t border-line-on-deep pt-6 md:mt-28 lg:grid-cols-12">
        <p className="type-eyebrow text-on-deep-muted lg:col-span-3">{t.keep}</p>
        <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-6">
          {handedOver.map((item) => (
            <li key={item} className="border-b border-line-on-deep py-3 text-on-deep">
              {item}
            </li>
          ))}
        </ul>
        <Action href="/contact" variant="light" arrow className="self-start lg:col-span-3 lg:justify-self-end">
          {t.cta}
        </Action>
      </Reveal>
    </Section>
  );
}
