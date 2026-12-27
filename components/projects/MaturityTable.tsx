import type { Content } from "@/data/content";
import { MaturityBadge } from "@/components/MaturityBadge";
import { Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

/** Capability maturity by layer (company profile capability table). */
export function MaturityTable({ c }: { c: Content }) {
  const t = c.ui.projectsPage;
  return (
    <Reveal>
      {/* On a phone the label sits under the capability, so nothing scrolls sideways. */}
      <div>
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line-strong">
              {[t.layer, t.capability, t.maturity].map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  className={cn("type-eyebrow py-4 pr-6 font-normal text-ink-subtle", i === 2 && "hidden md:table-cell")}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.capabilityMaturity.map((group) =>
              group.items.map((item, i) => (
                <tr key={item.name} className={i === 0 ? "border-t border-line-strong" : "border-t border-line"}>
                  {i === 0 && (
                    <th
                      scope="rowgroup"
                      rowSpan={group.items.length}
                      className="py-4 pr-6 align-top text-sm font-normal text-accent"
                    >
                      {group.layer}
                    </th>
                  )}
                  <td className="py-4 text-ink-strong md:pr-6">
                    {item.name}
                    <span className="mt-2 block md:hidden">
                      <MaturityBadge level={item.maturity} c={c} />
                    </span>
                  </td>
                  <td className="hidden py-4 md:table-cell">
                    <MaturityBadge level={item.maturity} c={c} />
                  </td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}
