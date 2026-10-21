import Image from "next/image";
import { pageContext, pageMetadata, type LangParams } from "@/lib/page";
import { PageHero } from "@/components/ui/page-hero";
import { Action } from "@/components/ui/action";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { PressSection } from "@/components/PressSection";

export async function generateMetadata({ params }: LangParams) {
  const { lang, c } = await pageContext(params);
  return pageMetadata(lang, "/portofolio", c.hackathonArticle.metaTitle, c.hackathonArticle.metaDescription);
}

/**
 * Hackathon 2025 article (URL kept as /portofolio for existing links).
 * Claimed results are labelled as the team's unverified claims.
 */
export default async function HackathonWinnerPage({ params }: LangParams) {
  const { lang, c } = await pageContext(params);
  const a = c.hackathonArticle;

  return (
    <>
      <PageHero
        eyebrow={a.eyebrow}
        title={a.title}
        lead={a.lead}
        homeLabel={c.ui.common.home}
        breadcrumb={[{ label: c.ui.common.news, href: "/news" }]}
      />

      <article className="mx-auto w-full max-w-4xl px-6 py-16 md:py-20 lg:px-10">
        <Reveal>
          <figure>
            <div className="relative aspect-video w-full overflow-hidden bg-surface-sunken">
              <Image
                src="/hackathon-winner.JPG"
                alt={a.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 896px"
                priority
              />
            </div>
            <figcaption className="mt-4 text-sm text-ink-subtle">{a.caption}</figcaption>
          </figure>
        </Reveal>

        <Reveal>
          <p className="mt-14 leading-relaxed text-ink">{a.intro}</p>
        </Reveal>

        {/* Pull quote */}
        <Reveal>
          <blockquote className="my-14 border-l-2 border-accent pl-8">
            <p className="type-title font-light leading-snug text-ink-strong">&ldquo;{a.quote}&rdquo;</p>
            <footer className="type-eyebrow mt-6 text-ink-subtle">{a.quoteBy}</footer>
          </blockquote>
        </Reveal>

        <Reveal>
          <p className="leading-relaxed text-ink">{a.problem}</p>
        </Reveal>

        {/* Claimed results — labelled as team claims, not verified figures. */}
        <section className="mt-14">
          <h2 className="type-title font-light">{a.claimsTitle}</h2>
          <RevealGroup className="mt-8 border-t border-line">
            {a.claims.map(([label, value]) => (
              <RevealItem key={label} className="grid grid-cols-[1fr_auto] gap-6 border-b border-line py-5">
                <span className="text-ink-muted">{label}</span>
                <span className="font-medium text-ink-strong">{value}</span>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-5 text-sm text-ink-subtle">{a.claimsNote}</p>
        </section>

        {/* Other winners */}
        <section className="mt-16">
          <h2 className="type-title font-light">{a.othersTitle}</h2>
          <RevealGroup className="mt-8 grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
            {a.others.map((o) => (
              <RevealItem key={o.name} surface="bg-surface" className="p-8">
                <p className="type-eyebrow text-ink-subtle">{o.place}</p>
                <h3 className="mt-4 text-lg">{o.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{o.description}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>

        {/* Attendees */}
        <section className="mt-16">
          <h2 className="type-title font-light">{a.supportTitle}</h2>
          <RevealGroup className="mt-8 border-t border-line">
            {a.support.map(([name, role]) => (
              <RevealItem
                key={name}
                className="grid grid-cols-1 gap-1 border-b border-line py-5 sm:grid-cols-[14rem_1fr] sm:gap-6"
              >
                <span className="font-medium text-ink-strong">{name}</span>
                <span className="text-sm text-ink-muted">{role}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>

        <div className="mt-16 border-t border-line pt-8">
          <p className="text-sm text-ink-subtle">
            {a.source}{" "}
            <a
              href="https://kumparan.com/kumparantech/future-of-tech-juara-hackathon-2025-ericsson-and-qualcomm-raih-hadiah-rp-90-juta-26F61okxRNS"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              kumparanTECH
            </a>
          </p>

          <div className="mt-10">
            <Action href="/projects" variant="outline" size="sm">
              {a.back}
            </Action>
          </div>
        </div>
      </article>

      <PressSection c={c} lang={lang} only="hackathon" />
    </>
  );
}
