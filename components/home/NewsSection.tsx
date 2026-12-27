import { ArrowRight } from "lucide-react";
import type { Content } from "@/data/content";
import { Link } from "@/components/ui/link";
import { SectionHeader } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { RevealGroup, RevealItem } from "@/components/motion";

/**
 * News & milestones — what has happened or is happening, each linked to its
 * evidence, as a ruled register: date, category, headline, small photo. Used
 * on home (with a header and "all news" link) and as the body of /news.
 */
export function NewsSection({ c, header = true }: { c: Content; header?: boolean }) {
  const t = c.ui.home.news;

  return (
    <section id="news" className="bg-surface py-20 md:py-32">
      <div className="mx-auto w-full max-w-site px-6 lg:px-10">
        {header && (
          <SectionHeader
            index="06"
            eyebrow={t.eyebrow}
            title={t.title}
            lead={t.lead}
            action={
              <Action href="/news" variant="outline" size="sm" arrow className="-mt-1 shrink-0">
                {t.link}
              </Action>
            }
            className="mb-14 md:mb-20"
          />
        )}

        <RevealGroup as="ol" className="border-t border-line-strong">
          {(header ? c.news.slice(0, 3) : c.news).map((item) => (
            <RevealItem as="li" key={item.title}>
              <Link
                href={item.href}
                className="group grid grid-cols-1 gap-x-10 gap-y-4 border-b border-line-strong py-8 transition-colors duration-300 hover:bg-surface-alt md:grid-cols-[11rem_1fr] md:py-10 lg:grid-cols-[14rem_1fr_15rem_1.5rem]"
              >
                <div className="type-eyebrow flex flex-wrap gap-x-4 gap-y-2 pt-1.5 md:flex-col">
                  <span className="text-ink-strong">{item.date}</span>
                  <span className="text-ink-subtle">{item.category}</span>
                </div>
                <div>
                  <h3 className="max-w-[26ch] text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.08] tracking-[-0.035em]">{item.title}</h3>
                  <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">{item.description}</p>
                </div>
                <div className="hidden aspect-[16/10] self-start overflow-hidden bg-deep lg:block">
                  {item.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      loading="lazy"
                      width={480}
                      height={300}
                      className="h-full w-full object-cover grayscale transition-[filter] duration-500 group-hover:grayscale-0"
                    />
                  )}
                </div>
                <ArrowRight
                  aria-hidden
                  strokeWidth={1.5}
                  className="hidden h-6 w-6 text-ink-strong transition-transform duration-300 group-hover:translate-x-1 lg:block"
                />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
