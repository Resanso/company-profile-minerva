import type { Content } from "@/data/content";
import { Section } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { SHOW_FACILITY_PHOTOS } from "@/lib/flags";

/** Profile and dated history (company profile p.3). */
export function ProfileHistory({ c }: { c: Content }) {
  const t = c.ui.about;
  return (
    <Section id="profile" tone="light" className="border-t border-line">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="type-eyebrow text-accent">{t.profileEyebrow}</p>
          <h2 className="type-headline mt-4 text-ink-strong">{c.profile.title}</h2>
          {c.profile.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-6 max-w-2xl leading-relaxed text-ink-muted">
              {p}
            </p>
          ))}
          <p className="mt-8 border-t border-line pt-5 text-sm text-ink-muted">{t.legal}</p>

          {SHOW_FACILITY_PHOTOS && (
            <div className="mt-10 grid grid-cols-2 gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/facility/plc.jpg" alt={t.facilityPlcAlt} className="aspect-[4/3] w-full object-cover" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/facility/cabin.jpg" alt={t.facilityCabinAlt} className="aspect-[4/3] w-full object-cover" />
            </div>
          )}
        </Reveal>

        <div>
          <p className="type-eyebrow text-ink-subtle">{t.historyEyebrow}</p>
          <RevealGroup as="ol" className="mt-6">
            {c.history.map((h) => (
              <RevealItem
                as="li"
                key={h.date}
                className="grid grid-cols-[7.5rem_1fr] gap-x-6 border-t border-line py-5"
              >
                <span className="font-mono text-sm text-accent">{h.date}</span>
                <div>
                  <h3 className="leading-snug text-ink-strong">{h.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{h.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}

/** Values as typographic rows: big number, title, text. No icons, no cards. */
export function ValuesRows({ c }: { c: Content }) {
  const t = c.ui.about;
  return (
    <Section id="values" tone="light">
      <Reveal>
        <p className="type-eyebrow text-accent">{t.valuesEyebrow}</p>
        <h2 className="type-headline mt-4 text-ink-strong">{t.valuesTitle}</h2>
      </Reveal>
      <RevealGroup as="ol" className="mt-12">
        {c.values.map((v, i) => (
          <RevealItem
            as="li"
            key={v.title}
            className="grid grid-cols-[4rem_1fr] gap-x-6 gap-y-3 border-t border-line py-10 md:grid-cols-[8rem_20rem_1fr] md:gap-x-10"
          >
            <span className="font-orbitron text-5xl leading-none text-accent md:text-7xl">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="type-title text-ink-strong">{v.title}</h3>
            <p className="col-start-2 max-w-xl text-lg leading-relaxed text-ink-muted md:col-start-3">{v.text}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
