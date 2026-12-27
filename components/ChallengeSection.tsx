import type { Content } from "@/data/content";
import { Section, SectionHeader } from "@/components/ui/section";
import { FragmentedDataDiagram } from "@/components/FragmentedDataDiagram";
import { RevealGroup, RevealItem, Reveal } from "@/components/motion";

/**
 * Company profile page 03 — The Industrial Challenge. A single idea: data
 * exists everywhere on the plant floor, but arrives fragmented. The
 * diagram plays it out (scattered sources, then one connected model); the
 * consequences and the answer follow in plain HTML.
 */
export function ChallengeSection({ c }: { c: Content }) {
  const t = c.ui.challenge;
  const { sources, consequences, transition } = c.industrialChallenge;

  return (
    <Section id="challenge" tone="alt">
      <SectionHeader eyebrow={t.eyebrow} title={t.title} />

      <Reveal className="mt-14 md:mt-20">
        <FragmentedDataDiagram
          sources={sources}
          labels={{ sources: t.sources, fragmented: t.fragmented, connected: t.connected }}
        />
      </Reveal>

      <p className="type-eyebrow mt-14 text-ink-subtle">{t.consequences}</p>
      <RevealGroup as="ul" className="mt-5 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
        {consequences.map((s) => (
          <RevealItem as="li" key={s} className="type-item border-t border-line-strong py-4 text-ink-strong">
            {s}
          </RevealItem>
        ))}
      </RevealGroup>

      <Reveal className="mt-16 md:mt-24">
        <p className="type-title max-w-3xl text-ink-strong">{transition}</p>
      </Reveal>
    </Section>
  );
}
