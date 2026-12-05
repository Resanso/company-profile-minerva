import { ArrowRight } from "lucide-react";
import type { Content } from "@/data/content";
import { Link } from "@/components/ui/link";
import { RevealGroup, RevealItem, Reveal } from "@/components/motion";
import { ExploreGlyph } from "@/components/home/ExploreGlyph";

/** "Explore Future Tech" — Siemens' closing band of company tiles, each with its own small looping drawing. */
export function ExploreSection({ c }: { c: Content }) {
  const t = c.ui.home.explore;

  return (
    <section className="bg-deep py-20 text-on-deep md:py-28">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="type-eyebrow text-accent-on-deep">{t.eyebrow}</p>
          <p className="type-headline mt-5 max-w-3xl">{t.title}</p>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-px border border-line-on-deep bg-line-on-deep sm:grid-cols-2 lg:grid-cols-4">
          {t.tiles.map((tile, i) => (
            <RevealItem key={tile.href} surface="bg-deep">
              <Link
                href={tile.href}
                className="group flex h-full min-h-64 flex-col p-8 transition-colors hover:bg-deep-soft"
              >
                <ExploreGlyph kind={i} />
                <p className="type-eyebrow mt-6 text-on-deep-muted">{tile.eyebrow}</p>
                <p className="mt-4 text-xl leading-snug text-on-deep">{tile.title}</p>
                <ArrowRight
                  aria-hidden
                  className="mt-auto h-5 w-5 text-accent-on-deep transition-transform group-hover:translate-x-1"
                />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
