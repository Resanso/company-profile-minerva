import type { Content } from "@/data/content";
import { MaturityBadge } from "@/components/MaturityBadge";
import { Reveal } from "@/components/motion";

/** Capability maturity by layer (company profile capability table). */
export function MaturityTable({ c }: { c: Content }) {
  const t = c.ui.projectsPage;
  return (
    <Reveal>
      <div className="-mx-6 overflow-x-auto px-6 lg:mx-0 lg:px-0">
        <table className="w-full min-w-[36rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-line-strong">
              {[t.layer, t.capability, t.maturity].map((h) => (
                <th key={h} scope="col" className="type-eyebrow py-4 pr-6 font-semibold text-ink-subtle">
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
                      className="py-4 pr-6 align-top font-orbitron text-sm font-normal tracking-wide text-accent"
                    >
                      {group.layer}
                    </th>
                  )}
                  <td className="py-4 pr-6 text-ink-strong">{item.name}</td>
                  <td className="py-4">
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
