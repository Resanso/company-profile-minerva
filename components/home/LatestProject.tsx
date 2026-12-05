import { ArrowRight } from "lucide-react";
import type { Content } from "@/data/content";
import { Link } from "@/components/ui/link";

/**
 * Latest project, as a one-line announcement bar right under the hero:
 * label chip, title, stage date, and the case-study link. The whole bar is
 * one link; text only, so it never competes with the hero photo.
 */
export function LatestProject({ c, project }: { c: Content; project: Content["projects"][number] }) {
  const t = c.ui.home.teaser;
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block border-b border-line bg-surface-alt transition-colors hover:bg-surface-sunken"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 md:flex-row md:items-center md:gap-6 lg:px-10">
        <span className="type-eyebrow self-start bg-accent px-2 py-1 text-[0.6875rem] text-white md:self-auto">{t.label}</span>
        <span className="min-w-0 flex-1 text-[0.9375rem] leading-snug text-ink-strong">
          <span className="font-semibold">{t.title}</span>
          <span className="mt-1 block text-ink-muted md:mt-0 md:inline">
            <span className="hidden md:inline"> · </span>
            {project.facts[0].value}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2 text-[0.9375rem] font-semibold text-accent">
          {t.link}
          <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
