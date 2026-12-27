import { ArrowRight } from "lucide-react";
import type { Content } from "@/data/content";
import { MinervaMark } from "@/components/brand/MinervaMark";
import { Action } from "@/components/ui/action";
import { Link } from "@/components/ui/link";
import { SectionHeader } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { AppScreens } from "@/components/minerva/AppScreens";

/**
 * MINERVA statement plus its two applications (company profile p.12–15).
 *
 *   spotlight — home page: statement, ARGUS and FLUX as photo-led panels,
 *               link onward to /minerva
 *   full      — /minerva hero: same statement; the panels jump to the
 *               application sections further down the page
 *
 * White ("Industrial Editorial"); each application opens with its real
 * screens (AppScreens). FLUX always carries its status line next to them.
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
    <section id="product" className="bg-surface py-20 md:py-32">
      <div className="mx-auto w-full max-w-site px-6 lg:px-10">
        <Reveal>
          <MinervaMark size="lg" showTagline className="mb-10 md:mb-14" />
          {full && (
            <>
              <p className="type-eyebrow text-accent">{t.eyebrow}</p>
              <h1 className="type-display mt-6 max-w-[18ch] text-ink-strong">{c.minerva.title}</h1>
              <p className="type-lead mt-8 max-w-xl text-ink-muted">{c.minerva.summary}</p>
            </>
          )}
        </Reveal>
        {!full && <SectionHeader index="03" eyebrow={t.eyebrow} title={c.minerva.title} lead={t.lead} />}

        <p className="type-eyebrow mt-16 text-ink-subtle md:mt-24">{t.appsEyebrow}</p>
        <RevealGroup className="mt-5 grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
          {c.minervaApps.map((app) => (
            <RevealItem key={app.id}>
              {/* Screens sit outside the link: their progress strip is clickable. */}
              <AppScreens app={app.id === "argus" ? "argus" : "flux"} {...(app.id === "argus" ? t.argusDemo : t.fluxDemo)} />
              {/* Same height on both sides, so the two applications line up. */}
              <p className="mt-3 text-xs leading-relaxed text-ink-muted lg:min-h-10">{app.id === "flux" ? c.flux.status : t.argusNote}</p>
              <Link href={`/minerva#${app.id}`} className="group block">
                <p className="mt-8 border-t border-line-strong pt-5 font-minerva text-3xl tracking-wide text-ink-strong">{app.name}</p>
                <p className="mt-4 text-xl tracking-[-0.02em] text-ink-strong">{app.tagline}</p>
                <p className="mt-2 max-w-lg leading-relaxed text-ink-muted">{app.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-accent">
                  {c.ui.common.learnMore}
                  <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        {!full && (
          <div className="mt-14">
            <Action href="/minerva" arrow>{t.explore}</Action>
          </div>
        )}
      </div>
    </section>
  );
}
