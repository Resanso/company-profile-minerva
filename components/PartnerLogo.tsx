import type { Partner } from "@/data/en/partners";
import { cn } from "@/lib/utils";

/** Grayscale logo (or the name as text), with its relationship label underneath unless hidden. */
export function PartnerLogo({
  partner,
  className,
  showLabel = true,
}: {
  partner: Partner;
  className?: string;
  /** The home strip shows logos only; /about keeps the relationship labels. */
  showLabel?: boolean;
}) {
  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      <div className="flex h-10 items-center">
        {partner.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={partner.logo} alt={partner.name} className={cn(partner.heightClass, "w-auto max-w-[9rem] object-contain grayscale")} />
        ) : (
          <span className="text-base font-semibold tracking-tight text-ink-strong">{partner.name}</span>
        )}
      </div>
      {showLabel && <span className="text-xs leading-snug text-ink-muted">{partner.label}</span>}
    </div>
  );
}
