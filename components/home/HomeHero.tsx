import type { Content } from "@/data/content";
import { Action } from "@/components/ui/action";
import { MaskWords } from "@/components/motion";
import { HeroVideo } from "@/components/home/HeroVideo";

/**
 * Home hero: the brand film full bleed behind the masthead (the section is
 * pulled up under the transparent Navbar), headline and actions as HTML on
 * the lower left, and a hairline metadata row at the foot.
 */
export function HomeHero({ t }: { t: Content["ui"]["home"]["hero"] }) {
  return (
    <section
      id="home"
      data-analytics-area="hero"
      className="relative isolate -mt-[var(--nav-h)] flex min-h-[100svh] flex-col overflow-hidden bg-deep text-white"
    >
      <HeroVideo labels={{ pause: t.pause, play: t.play }} />

      <div className="mx-auto flex w-full max-w-site flex-1 flex-col justify-end px-6 pb-10 pt-[calc(var(--nav-h)+2rem)] md:pb-14 lg:px-10">
        <p className="hero-rise type-eyebrow text-white/85">{t.eyebrow}</p>
        <h1 className="type-hero mt-5 text-white md:mt-7">
          <MaskWords text={`${t.titleStrong} ${t.titleMuted}`} delay={0.1} />
        </h1>
        <div
          style={{ animationDelay: "0.35s" }}
          className="hero-rise mt-7 flex flex-col gap-8 md:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
        >
          <p className="type-lead max-w-xl text-white/85">{t.lead}</p>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Action href={t.primary.href} variant="light" arrow>
              {t.primary.label}
            </Action>
            <Action href={t.secondary.href} variant="onDeep">
              {t.secondary.label}
            </Action>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-site px-6 lg:px-10">
        <ul className="type-eyebrow flex min-h-16 flex-wrap items-center gap-x-10 gap-y-2 border-t border-white/25 py-4 pr-14 text-white/75 md:gap-x-20">
          {t.meta.split(" · ").map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
