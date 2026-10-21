import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Future Tech logo (mark + wordmark + tagline), from the transparent master.
 * `onDark` swaps to the variant with a white wordmark for the deep band.
 * Size it with a height class; width follows the 344×190 aspect ratio.
 */
export function FutureTechMark({
  onDark = false,
  className,
}: {
  onDark?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={onDark ? "/brand/future-tech-logo-on-dark.png" : "/brand/future-tech-logo.png"}
      alt="Future Tech"
      width={344}
      height={190}
      priority
      className={cn("h-11 w-auto", className)}
    />
  );
}
