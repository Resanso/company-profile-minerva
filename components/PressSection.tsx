import { ArrowUpRight } from "lucide-react";
import type { Content } from "@/data/content";
import type { Locale } from "@/lib/i18n";
import { fill, localeNames } from "@/lib/i18n";
import { gsihCoverage, hackathonCoverage, officialRelease, pressOutlets, type PressItem } from "@/data/press";
import { Link } from "@/components/ui/link";
import { Section, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem, Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

function formatDate(iso: string, lang: Locale) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString(localeNames[lang].htmlLang === "id" ? "id-ID" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function PressList({ items, lang, t }: { items: PressItem[]; lang: Locale; t: Content["ui"]["press"] }) {
  return (
    <RevealGroup className="border-t border-line">
      {items.map((item) => (
        <RevealItem key={item.url}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid grid-cols-1 gap-2 border-b border-line py-5 transition-colors hover:bg-surface-alt sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-6 sm:px-3"
          >
            <span className="type-eyebrow text-ink-subtle">{item.outlet}</span>
            <span className="leading-snug text-ink-strong group-hover:text-accent">
              {item.title}
              {item.minerva && (
                <span className="ml-3 inline-block border border-accent-green px-1.5 py-0.5 align-middle text-[0.625rem] font-semibold uppercase tracking-wider text-accent-green">
                  {t.namesMinerva}
                </span>
              )}
            </span>
            <span className="flex items-center gap-2 text-sm text-ink-muted">
              {formatDate(item.date, lang)}
              <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

/**
 * Press coverage, grouped by event. Each row links out to the article; the
 * headline is shown as published. Used on /news (both groups) and on the
 * hackathon article (hackathon group only).
 */
export function PressSection({
  c,
  lang,
  only,
  header = true,
}: {
  c: Content;
  lang: Locale;
  only?: "hackathon" | "gsih";
  header?: boolean;
}) {
  const t = c.ui.press;
  const groups = [
    { key: "gsih", title: t.gsihGroup, items: gsihCoverage },
    { key: "hackathon", title: t.hackathonGroup, items: hackathonCoverage },
  ].filter((g) => !only || g.key === only);

  return (
    <Section id="media" tone="light">
      {header && <SectionHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} align="start" />}
      <div className={cn("space-y-16", header && "mt-14")}>
        {groups.map((g) => (
          <div key={g.key}>
            <Reveal className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="type-title font-light">{g.title}</h3>
              <span className="font-mono text-sm text-ink-subtle">{fill(t.articles, { n: g.items.length })}</span>
            </Reveal>
            {g.key === "hackathon" && (
              <a
                href={officialRelease.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mb-4 flex flex-col gap-2 border border-deep bg-deep p-5 text-on-deep sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="type-eyebrow shrink-0 text-accent-on-deep">{t.official} · Ericsson</span>
                <span className="leading-snug">{officialRelease.title}</span>
                <span className="flex shrink-0 items-center gap-2 text-sm text-on-deep-muted sm:ml-auto">
                  {formatDate(officialRelease.date, lang)}
                  <ArrowUpRight aria-hidden className="h-4 w-4" />
                </span>
              </a>
            )}
            <PressList items={g.items} lang={lang} t={t} />
          </div>
        ))}
      </div>
    </Section>
  );
}

/** Home-page strip: outlet names on a slow loop, linking to /news#media. */
export function PressStrip({ c }: { c: Content }) {
  const t = c.ui.press;
  const names = [...pressOutlets, ...pressOutlets];
  return (
    <Link href="/news#media" className="group block border-b border-line bg-surface py-6" aria-label={`${t.coveredBy}: ${pressOutlets.join(", ")}`}>
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-6 lg:px-10">
        <span className="type-eyebrow shrink-0 text-ink-subtle">{t.coveredBy}</span>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div aria-hidden className="flex w-max animate-[press-marquee_40s_linear_infinite] gap-12 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {names.map((n, i) => (
              <span key={`${n}-${i}`} className="whitespace-nowrap font-orbitron text-lg text-ink-muted transition-colors group-hover:text-ink-strong">
                {n}
              </span>
            ))}
          </div>
        </div>
        <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
