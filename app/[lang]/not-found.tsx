"use client";

import { useParams } from "next/navigation";
import { Action } from "@/components/ui/action";
import { getContent } from "@/data/content";
import { defaultLocale, isLocale } from "@/lib/i18n";

/** 404 for any unknown path under a locale. Client-side so it can read the locale. */
export default function NotFound() {
  const params = useParams<{ lang?: string }>();
  const t = getContent(isLocale(params?.lang) ? params.lang : defaultLocale).ui;

  return (
    <div className="flex min-h-screen items-center bg-surface">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
        <p className="type-eyebrow text-accent">{t.notFound.eyebrow}</p>
        <h1 className="type-display rule-accent mt-6 max-w-3xl">{t.notFound.title}</h1>
        <p className="type-lead mt-10 max-w-xl text-ink-muted">{t.notFound.lead}</p>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Action href="/" variant="solid">
            {t.common.backToHome}
          </Action>
          <Action href="/minerva" variant="outline">
            {t.notFound.platform}
          </Action>
        </div>
      </div>
    </div>
  );
}
