import { pageContext, pageMetadata, type LangParams } from "@/lib/page";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeader, Lattice, Cell, Eyebrow } from "@/components/ui/section";
import { WhyFutureTechSection } from "@/components/WhyFutureTechSection";
import { EcosystemSection } from "@/components/EcosystemSection";
import { FutureTechMark } from "@/components/brand/FutureTechMark";
import { MissionPillars } from "@/components/about/MissionPillars";
import { ProfileHistory, ValuesRows } from "@/components/about/ProfileHistory";
import { MinervaMark } from "@/components/brand/MinervaMark";
import { BlurWords, Reveal, RevealGroup, RevealItem } from "@/components/motion";

export async function generateMetadata({ params }: LangParams) {
  const { lang, c } = await pageContext(params);
  return pageMetadata(lang, "/about", c.ui.about.eyebrow, c.whoWeAre.description);
}

/**
 * About — the company, not the product: who we are, profile and history,
 * vision and mission, values, why Future Tech, the team, and the ecosystem.
 */
export default async function AboutPage({ params }: LangParams) {
  const { c } = await pageContext(params);
  const t = c.ui.about;
  const vm = c.visionMission;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        lead={c.whoWeAre.description}
        homeLabel={c.ui.common.home}
        breadcrumb={[{ label: t.eyebrow, href: "/about" }]}
      />

      {/* ── What we do ───────────────────────────────────────────── */}
      <Section tone="light">
        <Eyebrow>{t.pillarsEyebrow}</Eyebrow>
        <RevealGroup>
          <Lattice cols={3} className="mt-8">
            {c.whoWeAre.pillars.map((pillar) => (
              <RevealItem key={pillar.title} surface="bg-surface">
                <Cell>
                  <h3 className="text-xl">{pillar.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">{pillar.description}</p>
                </Cell>
              </RevealItem>
            ))}
          </Lattice>
        </RevealGroup>
      </Section>

      <ProfileHistory c={c} />

      {/* ── Vision ───────────────────────────────────────────────── */}
      <Section id="vision" tone="deep">
        <SectionHeader tone="deep" eyebrow={t.visionEyebrow} title={t.visionTitle} align="start" />

        {/* Vision */}
        <Reveal className="mt-16 max-w-5xl">
          <p className="type-eyebrow text-accent-on-deep">
            {vm.vision.title} · {vm.company}
          </p>
          <p className="type-headline mt-6 font-light leading-snug text-on-deep">{vm.vision.content}</p>
        </Reveal>

        {/* Mission — four pillars */}
        <p className="type-eyebrow mt-20 text-accent-on-deep">{vm.mission.title}</p>
        <div className="mt-6">
          <MissionPillars items={vm.mission.items} />
        </div>

        {/* Core principle */}
        <Reveal className="mt-20 border-l-2 border-accent-on-deep py-2 pl-8">
          <p className="type-eyebrow text-on-deep-muted">{vm.corePrinciple.title}</p>
          <p className="type-title mt-4 max-w-4xl leading-snug text-on-deep">
            <BlurWords text={vm.corePrinciple.content} />
          </p>
        </Reveal>

        {/* Closing statement and sign-off — brief page 13. */}
        <Reveal className="mt-20 border-t border-line-on-deep pt-14">
          <p className="type-title max-w-4xl font-light leading-snug text-on-deep">{vm.closing}</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <FutureTechMark onDark className="h-16" />
            <MinervaMark tone="dark" size="md" showTagline />
          </div>
        </Reveal>
      </Section>

      <ValuesRows c={c} />

      <WhyFutureTechSection c={c} />

      {/* ── Team ─────────────────────────────────────────────────── */}
      <Section id="team" tone="light">
        <SectionHeader eyebrow={t.teamEyebrow} title={t.teamTitle} align="start" />
        <RevealGroup className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {c.team.map((member) => (
            <RevealItem key={member.name} className="group">
              <div className="aspect-[4/5] w-full overflow-hidden bg-surface-sunken">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <h3 className="mt-6 text-lg">{member.name}</h3>
              <p className="mt-1 text-sm font-medium text-accent">{member.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{member.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <EcosystemSection c={c} />
    </>
  );
}
