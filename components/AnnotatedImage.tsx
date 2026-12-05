import type { AnnotatedImage as AnnotatedImageData } from "@/data/en/projects";
import { RevealGroup, RevealItem } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * "Diagrams are annotated real images" (company profile, design rules): a real
 * photo or screenshot with numbered teal dots on the things that matter, thin
 * white leader lines, and navy label plates (mono label + one sentence).
 *
 * Positions are percentages of the image. `x,y` is the dot; `px,py` is the
 * plate's anchor corner — top-left, or bottom-left when the plate sits in the
 * lower half so it never runs off the image. On small screens the plates move
 * into a numbered list under the image and only the dots stay on the photo.
 */
export function AnnotatedImage({
  image,
  className,
  priority = false,
}: {
  image: AnnotatedImageData;
  className?: string;
  priority?: boolean;
}) {
  const { annotations } = image;

  return (
    <figure className={cn("w-full", className)}>
      <div className="relative w-full overflow-hidden bg-deep" style={{ aspectRatio: `${image.width} / ${image.height}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Leader lines */}
        <svg
          aria-hidden
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
        >
          {annotations.map((a) => (
            <line
              key={a.label}
              x1={a.x}
              y1={a.y}
              x2={a.px}
              y2={a.py}
              stroke="white"
              strokeOpacity={0.85}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {/* Dots */}
        {annotations.map((a, i) => (
          <span
            key={a.label}
            aria-hidden
            className="absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-teal font-mono text-[0.6875rem] font-semibold text-deep ring-2 ring-white/80"
            style={{ left: `${a.x}%`, top: `${a.y}%` }}
          >
            {i + 1}
          </span>
        ))}

        {/* Plates (md+) */}
        <RevealGroup className="pointer-events-none absolute inset-0 hidden md:block">
          {annotations.map((a) => {
            const low = a.py > 55;
            return (
              <RevealItem
                key={a.label}
                className="absolute w-60 bg-deep/95 px-4 py-3 text-on-deep"
                style={{
                  left: `${a.px}%`,
                  maxWidth: `calc(${100 - a.px}% - 0.75rem)`,
                  ...(low ? { bottom: `${100 - a.py}%` } : { top: `${a.py}%` }),
                }}
              >
                <p className="font-mono text-[0.6875rem] uppercase tracking-wider text-teal">{a.label}</p>
                <p className="mt-1 text-[0.8125rem] leading-snug">{a.text}</p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>

      {/* Plates as a list (mobile) */}
      <ol className="mt-4 space-y-3 md:hidden">
        {annotations.map((a, i) => (
          <li key={a.label} className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal font-mono text-[0.6875rem] font-semibold text-deep">
              {i + 1}
            </span>
            <p className="text-sm leading-snug">
              <span className="font-mono text-[0.6875rem] uppercase tracking-wider text-ink-muted">{a.label}</span>
              <br />
              {a.text}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
