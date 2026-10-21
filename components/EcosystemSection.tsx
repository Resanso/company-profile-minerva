import type { Content } from "@/data/content";
import { Link } from "@/components/ui/link";
import { Section, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/motion";

/**
 * Company profile page 11 — Technology Ecosystem & Recognition. Kept
 * intentionally plain: every name carries an explicit relationship label so
 * no entry implies more than the real arrangement. No logo wall.
 */
export function EcosystemSection({ c }: { c: Content }) {
  const t = c.ui.about;

  return (
    <Section id="ecosystem" tone="light">
      <SectionHeader
        eyebrow={t.ecosystemEyebrow}
        title={t.ecosystemTitle}
        lead={t.ecosystemLead}
        align="start"
      />

      <RevealGroup className="mt-16 grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-3">
        {c.ecosystem.map((group) => (
          <RevealItem key={group.title}>
            <p className="type-eyebrow text-accent">{group.title}</p>
            <ul className="mt-6 border-t border-line">
              {group.entries.map((entry) => (
                <li key={entry.name} className="border-b border-line py-6">
                  <span className="type-eyebrow inline-block border border-line px-2 py-1 text-[0.6875rem] text-ink-muted">
                    {entry.relationship}
                  </span>
                  <p className="mt-4 text-lg text-ink-strong">
                    {entry.href ? (
                      <Link href={entry.href} className="transition-colors hover:text-accent">
                        {entry.name}
                      </Link>
                    ) : (
                      entry.name
                    )}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{entry.detail}</p>
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
