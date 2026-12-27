import type { Content } from "@/data/content";
import { Reveal } from "@/components/motion";
import { FilmPlayer } from "@/components/projects/FilmPlayer";

type Film = NonNullable<Content["projects"][number]["film"]>;

/**
 * The project film: a 16:9 player on a navy band, straight after the proof
 * points. It autoplays muted while on screen (see FilmPlayer). The film's text is burned in in English and the
 * soundtrack is music only, so /id gets a subtitle track that translates it,
 * on by default.
 */
export function ProjectFilm({ film, c, lang }: { film: Film; c: Content; lang: string }) {
  const t = c.ui.project;
  return (
    <section className="border-b border-line-on-deep bg-deep py-16 text-on-deep md:py-24">
      <div className="mx-auto grid w-full max-w-site grid-cols-1 gap-10 px-6 lg:grid-cols-[18rem_1fr] lg:gap-16 lg:px-10">
        <Reveal>
          <p className="type-eyebrow text-accent-on-deep">{t.filmEyebrow}</p>
          <h2 className="type-title mt-5 text-on-deep">{t.filmTitle}</h2>
          <p className="mt-5 text-sm leading-relaxed text-on-deep-muted">{t.filmCaption}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="aspect-video border border-line-on-deep bg-deep-soft">
            <FilmPlayer
              src={film.src}
              poster={film.poster}
              label={t.filmTitle}
              subtitles={lang === "id" ? film.subtitlesId : undefined}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
