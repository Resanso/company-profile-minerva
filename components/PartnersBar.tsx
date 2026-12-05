import type { Content } from "@/data/content";
import { PartnerLogo } from "@/components/PartnerLogo";

/** Partner logo strip after the home hero. Every logo carries its relationship label. */
export function PartnersBar({ c }: { c: Content }) {
  return (
    <div className="border-b border-line bg-surface py-10 md:py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="type-eyebrow text-ink-subtle">{c.ui.partners.eyebrow}</p>
        <ul className="mt-8 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:grid-cols-8">
          {c.partners.map((partner) => (
            <li key={partner.name}>
              <PartnerLogo partner={partner} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
