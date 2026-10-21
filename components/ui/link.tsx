"use client";

import NextLink from "next/link";
import { useParams } from "next/navigation";
import { defaultLocale, isLocale, localizeHref } from "@/lib/i18n";

/**
 * Drop-in for next/link that prefixes internal hrefs with the current
 * locale, so data and components can keep writing "/projects".
 */
export function Link({ href, ...rest }: React.ComponentProps<typeof NextLink> & { href: string }) {
  const params = useParams<{ lang?: string }>();
  const lang = isLocale(params?.lang) ? params.lang : defaultLocale;
  return <NextLink href={localizeHref(lang, href)} {...rest} />;
}
