import type { Content } from "@/data/content";
import { AnnotatedImage } from "@/components/AnnotatedImage";
import { MaturityBadge } from "@/components/MaturityBadge";
import { Section } from "@/components/ui/section";
import { Action } from "@/components/ui/action";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";

/** Section heading shared by the application sections. */
function AppHeader({ c, app }: { c: Content; app: Content["minervaApps"][number] }) {
  return (
    <Reveal>
      <div className="flex flex-wrap items-center gap-4">
        <h2 className="font-minerva text-4xl tracking-wide text-ink-strong md:text-5xl">{app.name}</h2>
        <MaturityBadge level={app.maturity} c={c} />
      </div>
      <p className="type-title mt-4 max-w-3xl font-light text-ink-strong">{app.tagline}</p>
      <p className="type-lead mt-4 max-w-2xl text-ink-muted">{app.summary}</p>
    </Reveal>
  );
}

/** ARGUS — proven in IntegrateX UC-2 (company profile p.14). */
export function ArgusSection({ c }: { c: Content }) {
  const t = c.ui.minerva;
  const a = c.argus;
  return (
    <Section id="argus" tone="light" className="scroll-mt-24 border-t border-line">
      <AppHeader c={c} app={a} />
      <Reveal className="mt-14">
        <AnnotatedImage image={a.photo} />
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3">
        <div>
          <p className="type-eyebrow text-accent">{t.argusTested}</p>
          <ul className="mt-5 space-y-3">
            {a.tested.map((item) => (
              <li key={item} className="border-t border-line pt-3 leading-snug text-ink-strong">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="type-eyebrow text-ink-subtle">{t.argusNext}</p>
          <ul className="mt-5 space-y-3">
            {a.inDevelopment.map((item) => (
              <li key={item} className="border-t border-dashed border-line-strong pt-3 leading-snug text-ink-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="type-eyebrow text-ink-subtle">{t.argusFit}</p>
          <p className="mt-5 border-t border-line pt-3 leading-relaxed text-ink-strong">{a.whereItFits}</p>
          <div className="mt-8">
            <Action href="/projects/integratex-forklift-safety" variant="quiet">
              {t.argusProject} →
            </Action>
          </div>
        </div>
      </div>
    </Section>
  );
}

/** FLUX — in development; seven capabilities on demo data (p.15). */
export function FluxSection({ c }: { c: Content }) {
  const t = c.ui.minerva;
  const f = c.flux;
  return (
    <Section id="flux" tone="alt" className="scroll-mt-24">
      <AppHeader c={c} app={f} />
      <Reveal className="mt-14">
        <AnnotatedImage image={f.twin} />
        <p className="mt-4 text-sm text-ink-muted">{f.status}</p>
      </Reveal>

      <p className="type-eyebrow mt-20 text-accent">{t.fluxCapabilities}</p>
      <RevealGroup as="ol" className="mt-6">
        {f.capabilities.map((cap, i) => (
          <RevealItem
            as="li"
            key={cap.title}
            className="grid grid-cols-[3.5rem_1fr] gap-x-6 gap-y-5 border-t border-line py-8 md:grid-cols-[5rem_1fr_1fr] md:gap-x-10"
          >
            <span className="type-stat text-3xl text-ink-subtle md:text-4xl">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl text-ink-strong">{cap.title}</h3>
                <MaturityBadge level="prototype" c={c} />
              </div>
              <p className="mt-3 max-w-md leading-relaxed text-ink-muted">{cap.text}</p>
            </div>
            {"image" in cap && cap.image ? (
              <div className="col-span-2 md:col-span-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cap.image.src} alt={cap.image.alt} loading="lazy" className="w-full border border-line" />
              </div>
            ) : (
              <div className="hidden md:block" />
            )}
          </RevealItem>
        ))}
      </RevealGroup>
      <p className="border-t border-line pt-6 text-sm text-ink-muted">{f.status}</p>
    </Section>
  );
}

/** "What works today" + deployment and data posture (p.12–13). */
export function MinervaTodaySection({ c }: { c: Content }) {
  const t = c.ui.minerva;
  return (
    <>
      <Section id="today" tone="light" className="scroll-mt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="type-eyebrow text-accent">{t.todayEyebrow}</p>
            <h2 className="type-headline mt-4 text-ink-strong">{t.todayTitle}</h2>
          </Reveal>
          <RevealGroup as="ul">
            {c.minerva.today.map((row) => (
              <RevealItem
                as="li"
                key={row.label}
                className="flex flex-col gap-3 border-t border-line py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-lg text-ink-strong">{row.label}</span>
                <MaturityBadge level={row.maturity} c={c} className="shrink-0" />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section id="data" tone="deep" className="scroll-mt-24">
        <Reveal>
          <p className="type-eyebrow text-accent-on-deep">{t.postureEyebrow}</p>
          <h2 className="type-headline mt-4 text-on-deep">{t.postureTitle}</h2>
        </Reveal>
        <RevealGroup as="ol" className="mt-12">
          {c.dataPosture.map((row, i) => (
            <RevealItem
              as="li"
              key={row.title}
              className="grid grid-cols-[3rem_1fr] gap-x-6 gap-y-2 border-t border-line-on-deep py-6 md:grid-cols-[4rem_18rem_1fr]"
            >
              <span className="font-mono text-sm text-teal">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lg text-on-deep">{row.title}</h3>
              <p className="col-start-2 leading-relaxed text-on-deep-muted md:col-start-3">{row.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </>
  );
}
