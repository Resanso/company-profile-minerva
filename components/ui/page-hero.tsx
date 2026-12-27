import { Link } from "@/components/ui/link";
import { MaskWords, Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Opening band for an inner page: breadcrumb, technical label, display
 * headline, lead paragraph, optional actions and optional media on the
 * right. The light variant sits on surface-alt; the deep variant is for pages
 * that open on the product or a project. The headline lifts out of a mask;
 * the rest rises in just after.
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
      <div className="mx-auto w-full max-w-site px-6 pb-16 pt-10 md:pb-24 md:pt-14 lg:px-10">
        {breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-14 md:mb-24">
            <ol className={cn("flex flex-wrap gap-2 text-sm", deep ? "text-on-deep-muted" : "text-ink-muted")}>
              <li>
                <Link href="/" className={cn("-my-2 inline-block py-2", deep ? "hover:text-on-deep" : "hover:text-accent")}>
                  {homeLabel}
                </Link>
              </li>
              {breadcrumb.map((crumb) => (
                <li key={crumb.href} className="flex gap-2">
                  <span aria-hidden>/</span>
                  <Link href={crumb.href} className={cn("-my-2 inline-block py-2", deep ? "hover:text-on-deep" : "hover:text-accent")}>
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
                "type-display mt-6 max-w-[16ch]",
                deep ? "text-on-deep" : "text-ink-strong",
              )}
            >
              {typeof title === "string" ? <MaskWords text={title} /> : title}
            </h1>
            <div className="hero-rise" style={{ animationDelay: "0.2s" }}>
              {lead && (
                <p className={cn("type-lead mt-8 max-w-xl", deep ? "text-on-deep-muted" : "text-ink-muted")}>
                  {lead}
                </p>
              )}
              {actions && <div className="mt-10 flex flex-col gap-4 sm:flex-row">{actions}</div>}
              {children}
            </div>
          </div>
          {media && <Reveal delay={0.3}>{media}</Reveal>}
        </div>
      </div>
    </section>
  );
}
