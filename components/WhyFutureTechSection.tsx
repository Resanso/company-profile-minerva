import type { Content } from "@/data/content";
import { RevealGroup, RevealItem } from "@/components/motion";
import { Section, SectionHeader, Lattice, Cell } from "@/components/ui/section";

/**
 * Company profile page 12 — Why Future Tech. Four differentiators plus a
 * single positioning line. Deliberately makes no comparative claim against
 * named competitors (Siemens, AVEVA, Schneider Electric) — the brief is
 * explicit that any such claim needs evidence this profile doesn't carry.
 */
export function WhyFutureTechSection({ c }: { c: Content }) {
  return (
    <Section id="why-us" tone="alt">
      <SectionHeader
        eyebrow={c.ui.about.whyEyebrow}
        title={c.ui.about.whyTitle}
        align="start"
      />

      <RevealGroup>
        <Lattice cols={4} className="mt-16">
          {c.whyFutureTech.map((item) => (
            <RevealItem key={item.index} surface="bg-surface">
              <Cell>
                <p className="type-eyebrow text-accent">{item.index}</p>
                <h3 className="mt-5 text-lg">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </Cell>
            </RevealItem>
          ))}
        </Lattice>
      </RevealGroup>

      <p className="type-title mx-auto mt-16 max-w-3xl text-center font-light leading-snug text-ink-strong">
        {c.whyFutureTechPositioning}
      </p>
    </Section>
  );
}
