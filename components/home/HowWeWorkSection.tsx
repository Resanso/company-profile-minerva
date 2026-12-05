import { Check } from "lucide-react";
import type { Content } from "@/data/content";
import { Section, SectionHeader } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { RevealGroup, RevealItem, Reveal } from "@/components/motion";

/**
 * "How we work with you": the engagement path (site assessment → scoped PoC
 * → validation → scale, shared with the industry pages) and what the client
 * keeps, taken from what was handed over in IntegrateX. No new claims: the
 * lead cites the IntegrateX dates from the project timeline.
 */
export function HowWeWorkSection({ c }: { c: Content }) {
  const t = c.ui.home.engage;
  const handedOver = c.projects.find((p) => p.handedOver?.length)?.handedOver ?? [];

  return (
    <Section tone="deep" id="how-we-work">
      <SectionHeader tone="deep" eyebrow={t.eyebrow} title={t.title} lead={t.lead} align="start" />

      <RevealGroup
        as="ol"
        className="mt-14 grid grid-cols-1 gap-px border border-line-on-deep bg-line-on-deep sm:grid-cols-2 lg:grid-cols-4"
      >
        {c.ui.industry.path.map((step, i) => (
          <RevealItem as="li" key={step.title} surface="bg-deep" className="p-6 md:p-8">
            <p className="font-mono text-xs text-accent-on-deep">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-4 text-lg text-on-deep">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-on-deep-muted">{step.description}</p>
          </RevealItem>
        ))}
      </RevealGroup>

      <Reveal className="mt-12 flex flex-col gap-8 border-t border-line-on-deep pt-10 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="type-eyebrow text-on-deep-muted">{t.keep}</p>
          <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
            {handedOver.map((item) => (
              <li key={item} className="flex items-start gap-3 text-on-deep">
                <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-teal" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <Action href="/contact" variant="accent" className="self-start">
          {t.cta}
        </Action>
      </Reveal>
    </Section>
  );
}
