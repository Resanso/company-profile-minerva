import type { Content } from "@/data/content";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Capability × project matrix. The fastest way to show industrial breadth:
 * every row is a capability, every column a real project, and a mark means
 * the capability is in use there (from each project's `capabilities` list).
 */
export function CapabilityMatrix({ c, tone = "light" }: { c: Content; tone?: "light" | "deep" }) {
  const t = c.ui.projectsPage;
  const deep = tone === "deep";

  return (
    <Reveal>
      <div className="-mx-6 overflow-x-auto px-6 lg:mx-0 lg:px-0">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <caption className="sr-only">{t.matrixTitle}</caption>
          <thead>
            <tr className={cn("border-b", deep ? "border-line-on-deep" : "border-line-strong")}>
              <th
                scope="col"
                className={cn("type-eyebrow py-4 pr-6 font-semibold", deep ? "text-on-deep-muted" : "text-ink-subtle")}
              >
                {t.capability}
              </th>
              {c.projects.map((p) => (
                <th key={p.slug} scope="col" className="w-[18%] px-3 py-4 align-bottom font-normal">
                  <Link
                    href={`/projects/${p.slug}`}
                    className={cn(
                      "block leading-snug transition-colors",
                      deep ? "text-on-deep hover:text-accent-on-deep" : "text-ink-strong hover:text-accent",
                    )}
                  >
                    {p.shortTitle}
                  </Link>
                  <span className={cn("mt-1 block text-xs", deep ? "text-on-deep-muted" : "text-ink-subtle")}>
                    {p.stage} · {p.sector}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.capabilities.map((cap, row) => (
              <tr key={cap.id} className={cn("border-b", deep ? "border-line-on-deep" : "border-line")}>
                <th scope="row" className={cn("py-3.5 pr-6 font-normal", deep ? "text-on-deep" : "text-ink")}>
                  {cap.label}
                </th>
                {c.projects.map((p, col) => {
                  const has = p.capabilities.includes(cap.id);
                  return (
                    <td key={p.slug} className="px-3 py-3.5">
                      {has ? (
                        <span
                          className={cn(
                            "inline-block h-3 w-3 animate-rise",
                            p.stage === "Pilot" ? "bg-accent-green" : deep ? "bg-accent-on-deep" : "bg-accent",
                          )}
                          style={{ animationDelay: `${(row + col) * 40}ms` }}
                          title={`${cap.label} — ${p.shortTitle}`}
                        >
                          <span className="sr-only">{t.demonstrated}</span>
                        </span>
                      ) : (
                        <span
                          aria-hidden
                          className={cn("inline-block h-px w-3", deep ? "bg-line-on-deep" : "bg-line")}
                        />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}
