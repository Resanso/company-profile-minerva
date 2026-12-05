import type { Content } from "@/data/content";
import { Reveal } from "@/components/motion";

type Film = NonNullable<Content["projects"][number]["film"]>;

/**
 * The project film: a click-to-play 16:9 player on a navy band, straight
 * after the proof points. Nothing autoplays and nothing loads until the
 * visitor presses play. The film's text is burned in in English and the
 * soundtrack is music only, so /id gets a subtitle track that translates it,
 * on by default.
 */
export function ProjectFilm({ film, c, lang }: { film: Film; c: Content; lang: string }) {
  const t = c.ui.project;
  return (
    <section className="border-b border-line-on-deep bg-deep py-16 text-on-deep md:py-24">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-[18rem_1fr] lg:gap-16 lg:px-10">
        <Reveal>
          <p className="type-eyebrow text-accent-on-deep">{t.filmEyebrow}</p>
          <h2 className="type-title mt-5 text-on-deep">{t.filmTitle}</h2>
          <p className="mt-5 text-sm leading-relaxed text-on-deep-muted">{t.filmCaption}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="aspect-video border border-line-on-deep bg-deep-soft">
            <video
              controls
              playsInline
              preload="none"
              poster={film.poster}
              aria-label={t.filmTitle}
              className="h-full w-full"
            >
              <source src={film.src} type="video/mp4" />
              {lang === "id" && (
                <track kind="subtitles" src={film.subtitlesId} srcLang="id" label="Bahasa Indonesia" default />
              )}
            </video>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
