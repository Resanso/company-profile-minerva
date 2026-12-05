import type { Content } from "@/data/content";
import type { Maturity } from "@/data/en/projects";
import type { SectorStatus } from "@/data/en/industries";
import { cn } from "@/lib/utils";

type Level = Maturity | SectorStatus;

/**
 * Maturity chip (company profile, capability table): "Proven in a project" is
 * solid, "Working prototype" outlined, "In development" / "Target sector"
 * dashed. Never colour-only — the label is always written out.
 */
export function MaturityBadge({
  level,
  c,
  tone = "light",
  className,
}: {
  level: Level;
  c: Pick<Content, "ui">;
  tone?: "light" | "deep";
  className?: string;
}) {
  const deep = tone === "deep";
  const label = c.ui.maturity[level];
  return (
    <span
      className={cn(
        "type-eyebrow inline-flex items-center px-2 py-1 text-[0.6875rem]",
        level === "proven" && (deep ? "bg-teal text-deep" : "bg-accent text-white"),
        level === "prototype" && (deep ? "border border-teal text-teal" : "border border-accent text-accent"),
        (level === "development" || level === "target") &&
          (deep ? "border border-dashed border-on-deep-muted text-on-deep-muted" : "border border-dashed border-line-strong text-ink-muted"),
        className,
      )}
    >
      {label}
    </span>
  );
}
