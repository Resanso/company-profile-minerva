import { Link } from "@/components/ui/link";
import { Action } from "@/components/ui/action";
import { FutureTechMark } from "@/components/brand/FutureTechMark";
import type { NavItem } from "@/data/navigation";
import type { Content } from "@/data/content";

/**
 * Site footer: a closing call to action on the deep band, then the sitemap
 * (generated from the same navigation data as the mega menu) and the legal
 * entity block.
 */
export function Footer({ navigation, ui }: { navigation: NavItem[]; ui: Content["ui"] }) {
  const f = ui.footer;
  return (
    <>
      {/* ── Closing CTA ─────────────────────────────────────────────── */}
      <section className="bg-deep text-on-deep" data-analytics-area="footer_cta">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-16 md:flex-row md:items-end md:justify-between md:py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="type-eyebrow text-accent-on-deep">{f.eyebrow}</p>
            <p className="type-headline mt-5 text-on-deep">{f.title}</p>
            <p className="type-lead mt-6 text-on-deep-muted">{f.lead}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-4 sm:flex-row">
            <Action href="/contact" variant="accent">
              {ui.common.requestBriefing}
            </Action>
            <Action href="/projects" variant="onDeep">
              {f.seeProjects}
            </Action>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────── */}
      <footer className="border-t border-line bg-surface text-ink" data-analytics-area="footer">
        <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10">
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:grid-cols-[1.4fr_repeat(5,1fr)]">
            <div className="col-span-2 md:col-span-3 lg:col-span-1">
              <FutureTechMark className="h-20" />
              <address className="mt-6 not-italic text-sm leading-relaxed text-ink-muted">
                <span className="font-medium text-ink-strong">
                  PT TEKNOLOGI INDUSTRI FUTURISTIK
                </span>
                <br />
                {f.legalForm}
                <br />
                NIB: 2109260026016
                <br />
                Kota Tangerang, Banten
                <br />
                <a
                  href="mailto:minervaenergyid@gmail.com"
                  className="transition-colors hover:text-ink-strong"
                >
                  minervaenergyid@gmail.com
                </a>
                <br />
                <a href="tel:+6282312872177" className="transition-colors hover:text-ink-strong">
                  +62 823-1287-2177
                </a>
              </address>
            </div>

            {navigation.map((item) => (
              <nav key={item.href} aria-label={item.label}>
                <Link href={item.href} className="type-eyebrow text-accent hover:text-accent-hover">
                  {item.label}
                </Link>
                <ul className="mt-5 space-y-3 text-sm">
                  {item.groups[0].links.slice(0, 6).map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-ink-muted transition-colors hover:text-ink-strong"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-sm text-ink-muted md:flex-row md:justify-between">
            <p>
              © {new Date().getFullYear()} PT Teknologi Industri Futuristik (Future Tech).{" "}
              {f.rights}
            </p>
            <div className="flex gap-6">
              <Link href="/news" className="hover:text-ink-strong">
                {ui.common.news}
              </Link>
              <Link href="/contact" className="hover:text-ink-strong">
                {ui.common.contactUs}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
