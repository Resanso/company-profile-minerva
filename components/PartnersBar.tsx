import type { Content } from "@/data/content";
import { PartnerLogo } from "@/components/PartnerLogo";

/** Partner logo strip after the home hero: logos only (relationships are spelled out on /about#ecosystem). */
export function PartnersBar({ c }: { c: Content }) {
  return (
    <div className="border-b border-line bg-surface py-12 md:py-16">
      <div className="mx-auto max-w-site px-6 lg:px-10">
        <p className="type-eyebrow text-ink-subtle">{c.ui.partners.eyebrow}</p>
        <ul className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-4 lg:grid-cols-7">
          {c.partners.map((partner) => (
            <li key={partner.name} title={partner.label}>
              <PartnerLogo partner={partner} showLabel={false} className="items-center" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
