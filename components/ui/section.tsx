import { Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Layout primitives for the Future Tech design system.
 *
 * Every page is built from horizontal bands. A band declares a `tone`, and
 * everything inside it — text colour, hairlines, action styling — follows from
 * that tone. Bands alternate light / alt / deep down the page.
 */

export type Tone = "light" | "alt" | "deep";

const toneSurface: Record<Tone, string> = {
  light: "bg-surface text-ink",
  alt: "bg-surface-alt text-ink",
  deep: "bg-deep text-on-deep",
};

export function Section({
  tone = "light",
  id,
  className,
  children,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        toneSurface[tone],
        "py-20 md:py-32",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-site px-6 lg:px-10">{children}</div>
    </section>
  );
}

/** Full-bleed band with no inner container — for edge-to-edge media. */
export function Band({
  tone = "light",
  id,
  className,
  children,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn(toneSurface[tone], className)}>
      {children}
    </section>
  );
}

export function Eyebrow({
  tone = "light",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <p
      className={cn(
        "type-eyebrow",
        tone === "deep" ? "text-accent-on-deep" : "text-accent",
        className,
      )}
    >
      {children}
    </p>
  );
}

/**
 * Section opener: a hairline with the technical label (optionally numbered,
 * "01 / Technology") and an action at its right end, then the headline with
 * the lead beside it. Sized by its own container, so it also works in a column.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  lead,
  action,
  tone = "light",
  className,
}: {
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  action?: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const deep = tone === "deep";
  return (
    <header className={cn("@container w-full min-w-0", className)}>
      <div
        className={cn(
          "flex min-h-9 items-start justify-between gap-6 border-t pt-4",
          deep ? "border-line-on-deep" : "border-line-strong",
        )}
      >
        <Eyebrow tone={tone}>
          {index && (
            <span className={deep ? "text-on-deep-muted" : "text-ink-subtle"}>
              {index}
              <span className="px-2">/</span>
            </span>
          )}
          {eyebrow}
        </Eyebrow>
        {action}
      </div>
      <Reveal className="mt-10 grid grid-cols-1 gap-x-12 gap-y-6 md:mt-16 @4xl:grid-cols-12">
        <h2
          className={cn(
            "type-headline max-w-[18ch]",
            lead ? "@4xl:col-span-8" : "@4xl:col-span-10",
            deep ? "text-on-deep" : "text-ink-strong",
          )}
        >
          {title}
        </h2>
        {lead && (
          <p
            className={cn(
              "type-lead max-w-md @4xl:col-span-4 @4xl:self-end @4xl:pb-1.5",
              deep ? "text-on-deep-muted" : "text-ink-muted",
            )}
          >
            {lead}
          </p>
        )}
      </Reveal>
    </header>
  );
}

/** Opener for a section with no headline of its own: the same ruled label row. */
export function SectionLabel({ tone = "light", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <div className={cn("border-t pt-4", tone === "deep" ? "border-line-on-deep" : "border-line-strong")}>
      <Eyebrow tone={tone}>{children}</Eyebrow>
    </div>
  );
}

/**
 * One large statement that darkens word by word as it scrolls past
 * (.scroll-ink in globals.css; plain text where unsupported).
 */
export function ScrollStatement({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={cn("scroll-ink type-headline text-ink-strong", className)}>
      {words.map((w, i) => (
        <span key={i} style={{ "--p": (i / words.length).toFixed(3) } as React.CSSProperties}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

/**
 * Hairline lattice. Children are laid on a 1px ruled grid with no gutters —
 * the enterprise alternative to floating cards.
 */
export function Lattice({
  cols = 3,
  tone = "light",
  className,
  children,
}: {
  cols?: 2 | 3 | 4;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  const colClass = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[cols];

  return (
    <div
      className={cn(
        "lattice grid-cols-1",
        colClass,
        tone === "deep" && "lattice-on-deep",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** A single cell inside a Lattice. */
export function Cell({
  tone = "light",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        tone === "deep" ? "bg-deep" : "bg-surface",
        "px-6 py-10 md:px-8 md:py-12",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Proof figure: a large numeral over a caption and supporting sentence.
 * Used only where the number is attributable — never for decoration.
 */
export function Stat({
  value,
  caption,
  description,
  source,
  tone = "deep",
  children,
}: {
  value: string;
  caption: string;
  description?: string;
  /** Where the figure comes from. Shown verbatim so a claim is checkable. */
  source?: string;
  tone?: Tone;
  children?: React.ReactNode;
}) {
  const isDeep = tone === "deep";

  return (
    <div className="flex flex-col">
      <p className={cn("type-stat", isDeep ? "text-on-deep" : "text-ink-strong")}>
        {value}
      </p>
      <p
        className={cn(
          "mt-4 text-base",
          isDeep ? "text-on-deep" : "text-ink-strong",
        )}
      >
        {caption}
      </p>
      {description && (
        <p
          className={cn(
            "mt-5 text-sm leading-relaxed",
            isDeep ? "text-on-deep-muted" : "text-ink-muted",
          )}
        >
          {description}
        </p>
      )}
      {source && (
        <p
          className={cn(
            "mt-4 text-xs leading-relaxed",
            isDeep ? "text-on-deep-muted/80" : "text-ink-subtle",
          )}
        >
          {source}
        </p>
      )}
      {children && <div className="mt-8">{children}</div>}
    </div>
  );
}
