import type { Metadata } from "next";
import { getContent } from "@/data/content";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";
import { generateMetadata as buildMetadata } from "@/lib/seo";

export type LangParams = { params: Promise<{ lang: string }> };

/** Resolve the route's locale and its content bundle. */
export async function pageContext(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  return { lang: locale, c: getContent(locale) };
}

/** Per-page metadata with canonical URL and hreflang alternates. */
export function pageMetadata(lang: Locale, path: string, title?: string, description?: string): Metadata {
  return buildMetadata({ lang, path, title, description });
}
