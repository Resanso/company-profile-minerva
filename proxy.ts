import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, type Locale } from "@/lib/i18n";

/**
 * Locale routing: any page request without an /en or /id prefix is redirected
 * to the visitor's locale — the saved toggle choice first, then the browser's
 * Accept-Language, then English.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (isLocale(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.redirect(url);
}

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;

  const accept = request.headers.get("accept-language") ?? "";
  // Indonesian browsers commonly send "id" or the legacy "in" tag.
  const wantsIndonesian = accept
    .split(",")
    .map((part) => part.split(";")[0].trim().toLowerCase())
    .some((tag) => tag.startsWith("id") || tag === "in" || tag.startsWith("in-"));

  return wantsIndonesian ? "id" : defaultLocale;
}

export const config = {
  // Skip API routes, Next internals and any file with an extension (images,
  // videos, icons, the .glb models).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
