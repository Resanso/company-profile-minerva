import { Link } from "@/components/ui/link";
import { Action } from "@/components/ui/action";
import { FutureTechMark } from "@/components/brand/FutureTechMark";
import type { NavItem } from "@/data/navigation";
import type { Content } from "@/data/content";

/**
 * Site footer: a closing call to action on the deep band, then the sitemap
 * on the same band (generated from the same navigation data as the mega menu) and the legal
 * entity block.
 */
export function Footer({ navigation, ui }: { navigation: NavItem[]; ui: Content["ui"] }) {
  const f = ui.footer;
  return (
    <>
      {/* ── Closing CTA ─────────────────────────────────────────────── */}
      <section className="bg-deep text-on-deep" data-analytics-area="footer_cta">
        <div className="mx-auto w-full max-w-site px-6 py-24 md:py-36 lg:px-10">
          <p className="type-eyebrow text-accent-on-deep">{f.eyebrow}</p>
          <h2 className="type-display mt-8 max-w-[16ch] text-on-deep">{f.title}</h2>
          <p className="type-lead mt-8 max-w-xl text-on-deep-muted">{f.lead}</p>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Action href="/contact" variant="light" arrow>
              {ui.common.requestBriefing}
            </Action>
            <Action href="/projects" variant="onDeep">
              {f.seeProjects}
            </Action>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────── */}
      <footer className="bg-deep text-on-deep" data-analytics-area="footer">
        <div className="mx-auto w-full max-w-site px-6 pb-12 lg:px-10">
          <div className="grid border-t border-line-on-deep pt-14 grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:grid-cols-[1.4fr_repeat(5,1fr)]">
            <div className="col-span-2 md:col-span-3 lg:col-span-1">
              <FutureTechMark onDark className="h-20" />
              <address className="mt-6 not-italic text-sm leading-relaxed text-on-deep-muted">
                <span className="font-medium text-on-deep">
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
                  className="inline-block py-1.5 transition-colors hover:text-on-deep md:py-0"
                >
                  minervaenergyid@gmail.com
                </a>
                <br />
                <a href="tel:+6282312872177" className="inline-block py-1.5 transition-colors hover:text-on-deep md:py-0">
                  +62 823-1287-2177
                </a>
              </address>
            </div>

            {navigation.map((item) => (
              <nav key={item.href} aria-label={item.label}>
                <Link href={item.href} className="type-eyebrow inline-block py-3 text-on-deep hover:text-accent-on-deep md:py-0">
                  {item.label}
                </Link>
                <ul className="mt-2 text-sm md:mt-5 md:space-y-3">
                  {item.groups[0].links.slice(0, 6).map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="block py-2 text-on-deep-muted transition-colors hover:text-on-deep md:inline md:py-0"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-4 border-t border-line-on-deep pt-8 text-sm text-on-deep-muted md:flex-row md:justify-between">
            <p>
              © {new Date().getFullYear()} PT Teknologi Industri Futuristik (Future Tech).{" "}
              {f.rights}
            </p>
            <div className="flex shrink-0 gap-6 whitespace-nowrap">
              <Link href="/news" className="py-2 hover:text-on-deep md:py-0">
                {ui.common.news}
              </Link>
              <Link href="/contact" className="py-2 hover:text-on-deep md:py-0">
                {ui.common.contactUs}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
