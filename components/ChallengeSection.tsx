import type { Content } from "@/data/content";
import { Section, SectionHeader } from "@/components/ui/section";
import { DrawLine, RevealGroup, RevealItem, Reveal } from "@/components/motion";

/**
 * Company profile page 03 — The Industrial Challenge. A single idea: data
 * exists everywhere on the plant floor, but arrives fragmented. Drawn in HTML
 * (sources → fragmented data → consequences) so it reads, translates and
 * indexes — this page exists purely to set up the technology that follows.
 */
export function ChallengeSection({ c }: { c: Content }) {
  const t = c.ui.challenge;
  const { sources, consequences, transition } = c.industrialChallenge;

  return (
    <Section id="challenge" tone="alt">
      <SectionHeader eyebrow={t.eyebrow} title={t.title} align="start" />

      <div className="mt-16 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
        <div>
          <p className="type-eyebrow text-ink-subtle">{t.sources}</p>
          <RevealGroup className="mt-5 flex flex-wrap gap-2">
            {sources.map((s) => (
              <RevealItem key={s}>
                <span className="block border border-line bg-surface px-4 py-3 text-[0.9375rem] text-ink">
                  {s}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.2} className="flex flex-col items-center gap-3 lg:flex-row">
          <DrawLine axis="x" className="hidden h-px w-12 bg-line-strong lg:block" />
          <DrawLine axis="y" className="h-8 w-px bg-line-strong lg:hidden" />
          <span className="type-eyebrow border border-dashed border-accent px-5 py-4 text-accent">
            {t.fragmented}
          </span>
          <DrawLine axis="x" delay={0.3} className="hidden h-px w-12 bg-line-strong lg:block" />
          <DrawLine axis="y" delay={0.3} className="h-8 w-px bg-line-strong lg:hidden" />
        </Reveal>

        <div>
          <p className="type-eyebrow text-ink-subtle">{t.consequences}</p>
          <RevealGroup className="mt-5 border-t border-line">
            {consequences.map((s) => (
              <RevealItem key={s}>
                <p className="border-b border-line py-3 text-[0.9375rem] text-ink-strong">{s}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>

      <Reveal className="mt-16 border-l-2 border-accent py-1 pl-6">
        <p className="type-title max-w-3xl font-light leading-snug text-ink-strong">{transition}</p>
      </Reveal>
    </Section>
  );
}
