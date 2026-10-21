/**
 * Locale setup. Every public page lives under /en/... or /id/...; proxy.ts
 * redirects bare paths to the visitor's locale (cookie, then
 * Accept-Language). Internal hrefs in data and components stay unprefixed —
 * `localizeHref` (and the `Link` wrapper in components/ui/link.tsx) adds the
 * prefix at render time.
 */

export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const localeNames: Record<Locale, { short: string; long: string; htmlLang: string; og: string }> = {
  en: { short: "EN", long: "English", htmlLang: "en", og: "en_US" },
  id: { short: "ID", long: "Bahasa Indonesia", htmlLang: "id", og: "id_ID" },
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Prefix an internal path with the locale; leaves external, mail and hash-only links alone. */
export function localizeHref(lang: Locale, href: string) {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const [first] = href.split(/[/?#]/).filter(Boolean);
  if (isLocale(first)) return href;
  return href === "/" ? `/${lang}` : `/${lang}${href}`;
}

/** Swap the locale segment of a pathname (used by the language toggle). */
export function switchLocalePath(pathname: string, to: Locale) {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) {
    parts[1] = to;
    return parts.join("/") || `/${to}`;
  }
  return localizeHref(to, pathname);
}

/** Fill a "{name}" template from the UI dictionary. */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}
