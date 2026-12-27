import type { Content } from "@/data/content";
import { RevealGroup, RevealItem } from "@/components/motion";

/** Mission as four ruled columns: number, title, text, keywords. */
export function MissionPillars({ items }: { items: Content["visionMission"]["mission"]["items"] }) {
  return (
    <RevealGroup as="ol" className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <RevealItem as="li" key={item.title} className="flex flex-col border-t border-line-on-deep pt-5">
          <p className="type-eyebrow text-accent-on-deep">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="type-item mt-8 text-on-deep">{item.title}</h3>
          <p className="mt-3 leading-relaxed text-on-deep-muted">{item.description}</p>
          <p className="mt-6 text-sm leading-relaxed text-on-deep-muted">{item.tags.join(" · ")}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
