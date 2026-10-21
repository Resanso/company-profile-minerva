import { Link } from "@/components/ui/link";
import { BlurWords, Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Opening band for an inner page: breadcrumb, eyebrow, display headline with
 * the brand rule, lead paragraph, optional actions and optional media on the
 * right. The light variant sits on surface-alt; the deep variant is for pages
 * that open on the product or a project. The headline sharpens in word by
 * word; the rest rises in just after.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumb = [],
  homeLabel = "Home",
  tone = "light",
  actions,
  media,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  breadcrumb?: { label: string; href: string }[];
  homeLabel?: string;
  tone?: "light" | "deep";
  actions?: React.ReactNode;
  media?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const deep = tone === "deep";

  return (
    <section
      className={cn(
        "border-b",
        deep ? "border-line-on-deep bg-deep text-on-deep" : "border-line bg-surface-alt",
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-14 md:py-20 lg:px-10">
        {breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className={cn("flex flex-wrap gap-2 text-sm", deep ? "text-on-deep-muted" : "text-ink-muted")}>
              <li>
                <Link href="/" className={deep ? "hover:text-on-deep" : "hover:text-accent"}>
                  {homeLabel}
                </Link>
              </li>
              {breadcrumb.map((crumb) => (
                <li key={crumb.href} className="flex gap-2">
                  <span aria-hidden>/</span>
                  <Link href={crumb.href} className={deep ? "hover:text-on-deep" : "hover:text-accent"}>
                    {crumb.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className={cn("grid grid-cols-1 gap-12", media && "lg:grid-cols-[1.1fr_1fr] lg:items-center")}>
          <div>
            {eyebrow && (
              <p className={cn("type-eyebrow", deep ? "text-accent-on-deep" : "text-accent")}>
                {eyebrow}
              </p>
            )}
            <h1
              className={cn(
                "type-display mt-6 max-w-4xl",
                deep ? "rule-accent-on-deep text-on-deep" : "rule-accent",
              )}
            >
              {typeof title === "string" ? <BlurWords text={title} /> : title}
            </h1>
            <Reveal delay={0.2}>
              {lead && (
                <p className={cn("type-lead mt-10 max-w-2xl", deep ? "text-on-deep-muted" : "text-ink-muted")}>
                  {lead}
                </p>
              )}
              {actions && <div className="mt-10 flex flex-col gap-4 sm:flex-row">{actions}</div>}
              {children}
            </Reveal>
          </div>
          {media && <Reveal delay={0.3}>{media}</Reveal>}
        </div>
      </div>
    </section>
  );
}
