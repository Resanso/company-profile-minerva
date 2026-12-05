import { ArrowRight } from "lucide-react";
import type { Content } from "@/data/content";
import { Link } from "@/components/ui/link";
import { LiveDot } from "@/components/motion";

/**
 * Latest project, as a case-study card that overlaps the hero's lower edge:
 * a large photo, the headline, and the project's own record (stage, role,
 * owner, KPI result) in a hairline table — no figure that isn't in the
 * project data. The whole card is one link.
 */
export function LatestProject({ c, project }: { c: Content; project: Content["projects"][number] }) {
  const t = c.ui.home.teaser;
  const [stage, ...facts] = project.facts;
  const rows = [...facts.slice(0, 2), project.highlights[0]].filter(Boolean);

  return (
    <div className="relative z-10 flow-root bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Link
          href={`/projects/${project.slug}`}
          className="group relative -mt-20 grid grid-cols-1 border border-line-strong bg-surface transition-colors hover:border-ink-strong md:-mt-28 lg:grid-cols-[1.05fr_1fr]"
        >
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-teal transition-transform duration-500 ease-out group-hover:scale-x-100"
          />

          <div className="relative aspect-[16/10] overflow-hidden bg-deep lg:aspect-auto lg:min-h-[26rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.image} alt={t.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
            <p className="absolute bottom-0 left-0 flex items-center gap-2 bg-deep px-4 py-3 font-mono text-[0.6875rem] uppercase tracking-wider text-on-deep">
              <LiveDot /> {stage.value}
            </p>
          </div>

          <div className="flex flex-col p-6 md:p-10">
            <p className="type-eyebrow flex items-center gap-2 text-accent">
              <span aria-hidden className="h-2 w-2 bg-accent" />
              {t.label}
            </p>
            <p className="mt-5 text-2xl font-medium leading-snug text-ink-strong md:text-[1.75rem]">{t.title}</p>
            <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-ink-muted">{t.text}</p>

            <dl className="mt-8 border-t border-line">
              {rows.map((r) => (
                <div key={r.label} className="grid grid-cols-[minmax(0,10rem)_1fr] gap-4 border-b border-line py-3 text-sm">
                  <dt className="text-ink-muted">{r.label}</dt>
                  <dd className="font-medium text-ink-strong">{r.value}</dd>
                </div>
              ))}
            </dl>

            <span className="mt-8 inline-flex items-center gap-2 self-start bg-accent px-5 py-3 text-[0.9375rem] font-semibold text-white transition-colors group-hover:bg-accent-hover">
              {t.link}
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
