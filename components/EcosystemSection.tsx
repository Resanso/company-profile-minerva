import type { Content } from "@/data/content";
import { ArrowRight } from "lucide-react";
import { Link } from "@/components/ui/link";
import { Section, SectionHeader } from "@/components/ui/section";
import { PartnerLogo } from "@/components/PartnerLogo";
import { RevealGroup, RevealItem } from "@/components/motion";

/**
 * Ecosystem & recognition, grouped by what actually happened (hackathon,
 * showcase, IntegrateX). Every organisation carries its relationship label.
 */
export function EcosystemSection({ c }: { c: Content }) {
  const t = c.ui.about;

  return (
    <Section id="ecosystem" tone="light">
      <SectionHeader eyebrow={t.ecosystemEyebrow} title={t.ecosystemTitle} lead={t.ecosystemLead} />

      <RevealGroup as="ol" className="mt-14">
        {c.ecosystem.map((group) => (
          <RevealItem
            as="li"
            key={group.title}
            className="grid grid-cols-1 gap-8 border-t border-line py-10 lg:grid-cols-[22rem_1fr] lg:gap-12"
          >
            <div>
              <h3 className="type-item text-ink-strong">
                {group.href ? (
                  <Link href={group.href} className="-my-2 inline-block py-2 transition-colors hover:text-accent">
                    {group.title}
                    <ArrowRight aria-hidden strokeWidth={1.5} className="ml-2 inline h-4 w-4" />
                  </Link>
                ) : (
                  group.title
                )}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{group.detail}</p>
            </div>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-4">
              {group.partners.map((p) => (
                <li key={p.name + p.label}>
                  <PartnerLogo partner={p} />
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
