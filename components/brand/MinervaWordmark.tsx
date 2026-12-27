import { cn } from "@/lib/utils";

/**
 * MINERVA wordmark, redrawn as a vector from the brand kit
 * (public/brand/minerva-logo-reference.png). Letters take the text colour, so
 * it turns white on dark; the E keeps its brand red and green, as in the kit's
 * light and dark variations. For the navigation; MinervaMark is the PNG lockup
 * with the tagline. Size it with a height class.
 */
export function MinervaWordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="13 14 1965 241" role="img" aria-label="MINERVA" className={cn("h-3 w-auto shrink-0", className)}>
      <g fill="currentColor">
        <path d="M13 255V14H59L167 138L277 14H320V255H274V85L167 203L60 85V255Z" />
        <path d="M360 14H407V255H360Z" />
        <path d="M447 255V14H492L662 187V14H708V255H663L494 84V255Z" />
        <path d="M1083 14H1281A73 73 0 0 1 1283 160L1353 255H1292L1224 160H1130V255H1083V115H1281A27.5 27.5 0 0 0 1281 60H1083Z" />
        <path d="M1367 14H1421L1537 208L1655 14H1709L1565 255H1511Z" />
        <path d="M1636 255L1783 14H1835L1978 255H1922L1809 60L1738 177H1809L1787 223H1710L1691 255Z" />
      </g>
      <path fill="#D32F2F" d="M761 14H1030V62H761ZM761 110H982V158H761Z" />
      <path fill="#2E7D32" d="M761 206H1030V255H761Z" />
    </svg>
  );
}
