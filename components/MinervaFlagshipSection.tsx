import { ArrowRight } from "lucide-react";
import type { Content } from "@/data/content";
import { MinervaMark } from "@/components/brand/MinervaMark";
import { MaturityBadge } from "@/components/MaturityBadge";
import { Action } from "@/components/ui/action";
import { Link } from "@/components/ui/link";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { ArgusLoop, FluxLoop } from "@/components/minerva/AppLoops";

/**
 * MINERVA statement plus its two applications (company profile p.12–15).
 *
 *   spotlight — home page: statement, ARGUS and FLUX as photo-led panels,
 *               link onward to /minerva
 *   full      — /minerva hero: same statement; the panels jump to the
 *               application sections further down the page
 *
 * White ("Industrial Editorial"); each application opens with an
 * illustrative motion panel (AppLoops). FLUX always carries its status line
 * next to its screen.
 */
export function MinervaFlagshipSection({
  c,
  variant = "spotlight",
}: {
  c: Content;
  variant?: "spotlight" | "full";
}) {
  const t = c.ui.minerva;
  const full = variant === "full";

  return (
    <section id="product" className="bg-surface py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="type-eyebrow text-accent">{t.eyebrow}</p>
          <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <MinervaMark size="lg" showTagline />
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">{t.aside}</p>
          </div>
          {full ? (
            <h1 className="type-display mt-12 max-w-4xl text-ink-strong">{c.minerva.title}</h1>
          ) : (
            <h2 className="type-headline mt-12 max-w-3xl text-ink-strong">{c.minerva.title}</h2>
          )}
          <p className="type-lead mt-6 max-w-2xl text-ink-muted">{full ? c.minerva.summary : t.lead}</p>
        </Reveal>

        <p className="type-eyebrow mt-16 text-ink-subtle">{t.appsEyebrow}</p>
        <RevealGroup className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2">
          {c.minervaApps.map((app) => (
            <RevealItem key={app.id}>
              {/* Motion panel sits outside the link: its chapter strip is clickable. */}
              {app.id === "argus" ? <ArgusLoop t={t.argusDemo} /> : <FluxLoop t={t.fluxDemo} />}
              {app.id === "flux" && <p className="mt-3 text-xs leading-relaxed text-ink-muted">{c.flux.status}</p>}
              <Link href={`/minerva#${app.id}`} className="group block">
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <p className="font-minerva text-2xl tracking-wide text-ink-strong">{app.name}</p>
                  <MaturityBadge level={app.maturity} c={c} />
                </div>
                <p className="mt-3 text-lg text-ink-strong">{app.tagline}</p>
                <p className="mt-2 max-w-lg leading-relaxed text-ink-muted">{app.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-accent">
                  {c.ui.common.learnMore}
                  <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        {!full && (
          <div className="mt-14">
            <Action href="/minerva">{t.explore}</Action>
          </div>
        )}
      </div>
    </section>
  );
}
