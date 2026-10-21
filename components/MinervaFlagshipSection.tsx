import type { CSSProperties } from "react";
import type { Content } from "@/data/content";
import { ProductCard } from "@/components/ProductCard";
import { MinervaMark } from "@/components/brand/MinervaMark";
import { MinervaArchitecture } from "@/components/MinervaArchitecture";
import { Action } from "@/components/ui/action";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";

/**
 * Company profile page 06 — MINERVA. Deliberately its own sub-brand zone:
 * MINERVA's navy/red/green identity is pinned for the width of this section
 * via a local --color-accent override that ProductCard and its "Learn more"
 * links inherit through the cascade.
 *
 *   spotlight — home page: mark, statement, capability cards, link onward
 *   full      — /minerva: adds the architecture diagram before the cards so
 *               MINERVA reads as a platform, not a dashboard
 */
export function MinervaFlagshipSection({
  c,
  variant = "spotlight",
}: {
  c: Content;
  variant?: "spotlight" | "full";
}) {
  const t = c.ui.minerva;
  const accentOverride = {
    "--color-accent": "var(--color-minerva-red)",
    "--color-accent-hover": "var(--color-minerva-red-dark)",
  } as CSSProperties;

  return (
    <section id="product" className="relative isolate overflow-hidden bg-deep py-20 md:py-28">
      <video
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/videos/video-dashboard.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-deep/75" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="type-eyebrow text-minerva-slate-3">{t.eyebrow}</p>

          <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <MinervaMark tone="dark" size="lg" showTagline />
            <p className="max-w-sm text-sm leading-relaxed text-minerva-slate-3">{t.aside}</p>
          </div>

          <p className="type-lead mt-12 max-w-2xl text-minerva-slate-3">{t.lead}</p>
        </Reveal>

        {variant === "full" && (
          <div id="architecture" className="mt-20 scroll-mt-40">
            <p className="type-eyebrow text-accent-on-deep">{t.architectureEyebrow}</p>
            <p className="type-headline mt-4 text-on-deep">{t.architectureTitle}</p>
            <p className="type-lead mt-4 max-w-2xl text-on-deep-muted">{t.architectureLead}</p>
            <div className="mt-12">
              <MinervaArchitecture c={c} />
            </div>
          </div>
        )}

        <div style={accentOverride}>
          <p className="type-eyebrow mt-20 text-minerva-slate-3">{t.capabilities}</p>
          <RevealGroup className="mt-8 hidden gap-px bg-minerva-slate-1 md:grid md:grid-cols-2 lg:grid-cols-4">
            {c.products.map((product) => (
              <RevealItem key={product.id}>
                <ProductCard {...product} learnMore={c.ui.common.learnMore} />
              </RevealItem>
            ))}
          </RevealGroup>

          {/* Mobile: horizontal snap rail */}
          <div className="mt-8 md:hidden">
            <div className="scrollbar-hide -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2">
              {c.products.map((product) => (
                <div key={product.id} className="w-[85vw] shrink-0 snap-center">
                  <ProductCard {...product} learnMore={c.ui.common.learnMore} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {variant === "spotlight" && (
          <div className="mt-12">
            <Action href="/minerva" variant="onDeep">
              {t.explore}
            </Action>
          </div>
        )}
      </div>
    </section>
  );
}
