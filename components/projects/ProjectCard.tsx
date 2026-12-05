import { ArrowRight } from "lucide-react";
import type { Content } from "@/data/content";
import type { Project } from "@/data/en/projects";
import { Link } from "@/components/ui/link";
import { CountUp } from "@/components/motion";
import { SceneLoop } from "@/components/iso/SceneLoop";
import { hackathonCoverage } from "@/data/press";
import { cn } from "@/lib/utils";

/** Stage chip. Pilot and PoC are visually distinct so they are never confused. */
export function StageBadge({
  project,
  tone = "light",
}: {
  project: Pick<Project, "stage" | "stageLabel" | "status">;
  tone?: "light" | "deep";
}) {
  const deep = tone === "deep";
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={cn(
          "type-eyebrow shrink-0 whitespace-nowrap px-2 py-1 text-[0.6875rem]",
          project.stage === "Pilot"
            ? "bg-accent-green text-white"
            : deep
              ? "border border-accent-on-deep text-accent-on-deep"
              : "border border-accent text-accent",
        )}
      >
        {project.stageLabel}
      </span>
      <span
        className={cn(
          "inline-flex items-center gap-2 text-xs",
          deep ? "text-on-deep-muted" : "text-ink-muted",
        )}
      >
        {project.status}
      </span>
    </span>
  );
}

/**
 * Project card. Leads with the stage and the proof points, then the
 * capabilities demonstrated — the card exists to show what the platform has
 * done in a real environment, not to decorate.
 */
export function ProjectCard({
  project,
  c,
  tone = "light",
}: {
  project: Project;
  c: Content;
  tone?: "light" | "deep";
}) {
  const deep = tone === "deep";
  const labels = project.capabilities
    .map((id) => c.capabilities.find((cap) => cap.id === id)?.label)
    .filter(Boolean)
    .slice(0, 4);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group flex h-full flex-col border transition-colors",
        deep
          ? "border-line-on-deep bg-deep-soft/60 hover:border-on-deep-muted"
          : "border-line bg-surface hover:border-ink-strong",
      )}
    >
      <div className={cn("relative aspect-[16/9] overflow-hidden", deep ? "bg-deep" : "bg-surface-sunken")}>
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.image.src} alt={project.image.alt} className="h-full w-full object-cover" />
        ) : (
          <SceneLoop
            kind="project"
            id={project.slug}
            steps={project.pipeline.length}
            iso={c.ui.iso}
            className="h-full w-full bg-[#0b111a]"
          />
        )}
        <p
          className={cn(
            "type-eyebrow absolute left-0 top-0 px-3 py-2 text-[0.6875rem]",
            deep ? "bg-deep text-on-deep-muted" : "bg-surface text-ink-muted",
          )}
        >
          {project.sector}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <StageBadge project={project} tone={tone} />
        <p className={cn("type-eyebrow mt-5", deep ? "text-on-deep-muted" : "text-ink-subtle")}>
          {project.program}
        </p>
        <h3 className={cn("mt-3 text-xl leading-snug", deep ? "text-on-deep" : "text-ink-strong")}>
          {project.title}
        </h3>
        <p className={cn("mt-2 text-sm", deep ? "text-on-deep-muted" : "text-ink-muted")}>{project.site}</p>

        <dl
          className={cn(
            "mt-6 grid grid-cols-3 gap-4 border-y py-5",
            deep ? "border-line-on-deep" : "border-line",
          )}
        >
          {project.highlights.map((h) => (
            <div key={h.label}>
              <dd className={cn("font-minerva text-2xl", deep ? "text-on-deep" : "text-ink-strong")}>
                <CountUp value={h.value} />
              </dd>
              <dt className={cn("mt-1 text-xs leading-snug", deep ? "text-on-deep-muted" : "text-ink-muted")}>
                {h.label}
              </dt>
            </div>
          ))}
        </dl>

        <ul className="mt-5 flex flex-wrap gap-2">
          {labels.map((label) => (
            <li
              key={label}
              className={cn(
                "border px-2.5 py-1 text-xs",
                deep ? "border-line-on-deep text-on-deep-muted" : "border-line text-ink",
              )}
            >
              {label}
            </li>
          ))}
        </ul>

        <span
          className={cn(
            "mt-auto flex items-center gap-2 pt-8 text-[0.9375rem] font-semibold",
            deep ? "text-accent-on-deep" : "text-accent",
          )}
        >
          {c.ui.common.readCaseStudy}
          <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/**
 * Recognition card — same anatomy as ProjectCard (media, chip, program line,
 * title, three proof figures) so it can sit in the same row. Figures are
 * verified: 1st place, 50 teams entered (kumparanTECH), and the number of
 * articles in data/press.ts covering the win.
 */
export function RecognitionCard({ c, tone = "deep" }: { c: Content; tone?: "light" | "deep" }) {
  const deep = tone === "deep";
  const r = c.hackathonRecognition;
  const t = c.ui.home.proven;
  const stats = [
    { value: "1st", label: t.place },
    { value: "50", label: t.teams },
    { value: String(hackathonCoverage.length), label: t.articles },
  ];

  return (
    <Link
      href={r.href}
      className={cn(
        "group flex h-full flex-col border transition-colors",
        deep
          ? "border-line-on-deep bg-deep-soft/60 hover:border-on-deep-muted"
          : "border-line bg-surface hover:border-ink-strong",
      )}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-deep">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={r.image.src} alt={r.image.alt} className="h-full w-full object-cover" />
        <p
          className={cn(
            "type-eyebrow absolute left-0 top-0 px-3 py-2 text-[0.6875rem]",
            deep ? "bg-deep text-on-deep-muted" : "bg-surface text-ink-muted",
          )}
        >
          Ericsson · Qualcomm
        </p>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <span className="inline-flex items-center gap-2">
          <span className="type-eyebrow bg-accent px-2 py-1 text-[0.6875rem] text-white">{t.recognition}</span>
          <span className={cn("text-xs", deep ? "text-on-deep-muted" : "text-ink-muted")}>{r.date}</span>
        </span>
        <p className={cn("type-eyebrow mt-5", deep ? "text-on-deep-muted" : "text-ink-subtle")}>
          {t.recognitionProgram}
        </p>
        <h3 className={cn("mt-3 text-xl leading-snug", deep ? "text-on-deep" : "text-ink-strong")}>{r.title}</h3>
        <p className={cn("mt-2 text-sm leading-relaxed", deep ? "text-on-deep-muted" : "text-ink-muted")}>
          {r.description}
        </p>

        <dl
          className={cn(
            "mt-6 grid grid-cols-3 gap-4 border-y py-5",
            deep ? "border-line-on-deep" : "border-line",
          )}
        >
          {stats.map((s) => (
            <div key={s.label}>
              <dd className={cn("font-minerva text-2xl", deep ? "text-on-deep" : "text-ink-strong")}>
                <CountUp value={s.value} />
              </dd>
              <dt className={cn("mt-1 text-xs leading-snug", deep ? "text-on-deep-muted" : "text-ink-muted")}>
                {s.label}
              </dt>
            </div>
          ))}
        </dl>

        <p className={cn("mt-5 text-xs leading-relaxed", deep ? "text-on-deep-muted" : "text-ink-muted")}>
          {t.featured}
        </p>

        <span
          className={cn(
            "mt-auto flex items-center gap-2 pt-8 text-[0.9375rem] font-semibold",
            deep ? "text-accent-on-deep" : "text-accent",
          )}
        >
          {t.readStory}
          <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/**
 * The founding team's 2024 research, as the third "Proven in the field"
 * card. Confidential: generic wording only — no client, material, site,
 * partner or figure, and no link to MINERVA's origin. The photo is a crop
 * with supplier labels and screens removed (approved Dec 2026). Labelled
 * as prior research, not a Future Tech project.
 */
export function ResearchCard({ c }: { c: Content }) {
  const t = c.ui.home.proven.research;
  return (
    <Link
      href="/about#profile"
      className="group flex h-full flex-col border border-line-on-deep bg-deep-soft/60 transition-colors hover:border-on-deep-muted"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line-on-deep bg-deep">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/about/research-2024.jpg" alt={t.imageAlt} className="h-full w-full object-cover" />
        <p className="absolute left-0 top-0 bg-deep px-3 py-2 font-orbitron text-sm font-medium text-on-deep">{t.year}</p>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <span className="type-eyebrow self-start border border-dashed border-on-deep-muted px-2 py-1 text-[0.6875rem] text-on-deep-muted">
          {t.tag}
        </span>
        <h3 className="mt-5 text-xl leading-snug text-on-deep">{t.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-on-deep-muted">{t.text}</p>
        <p className="mt-6 border-t border-line-on-deep pt-5 text-xs leading-relaxed text-on-deep-muted">{t.note}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[0.9375rem] font-semibold text-accent-on-deep">
          {t.link}
          <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
