import { ArrowRight } from "lucide-react";
import type { Content } from "@/data/content";
import { Link } from "@/components/ui/link";
import { SectionHeader } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { RevealGroup, RevealItem } from "@/components/motion";

/**
 * News & milestones — what has happened or is happening, each linked to its
 * evidence. Replaces the old forward-looking roadmap. Used on home (with a
 * header and "all news" link) and as the body of /news.
 */
export function NewsSection({ c, header = true }: { c: Content; header?: boolean }) {
  const t = c.ui.home.news;

  return (
    <section className="bg-surface-alt py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {header && (
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} align="start" />
            <Action href="/news" variant="outline" size="sm">
              {t.link}
            </Action>
          </div>
        )}

        <RevealGroup
          className={
            header ? "grid grid-cols-1 gap-6 md:grid-cols-3" : "grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
          }
        >
          {(header ? c.news.slice(0, 3) : c.news).map((item) => (
            <RevealItem key={item.title}>
              <Link
                href={item.href}
                className="group flex h-full flex-col border border-line bg-surface transition-colors hover:border-ink-strong"
              >
                <div className="aspect-[16/9] overflow-hidden bg-deep">
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.image.src} alt={item.image.alt} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-end p-6">
                      <p className="font-minerva text-2xl uppercase leading-tight text-on-deep">{item.category}</p>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="type-eyebrow text-accent">{item.category}</p>
                  <p className="mt-3 text-lg leading-snug text-ink-strong">{item.title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.description}</p>
                  <div className="mt-auto flex items-center justify-between pt-6 text-sm">
                    <span className="text-ink-subtle">{item.date}</span>
                    <ArrowRight aria-hidden className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
