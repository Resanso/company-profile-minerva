"use client";

import { useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Link } from "@/components/ui/link";
import { Action } from "@/components/ui/action";
import { FutureTechMark } from "@/components/brand/FutureTechMark";
import type { NavItem } from "@/data/navigation";
import type { Content } from "@/data/content";
import { LOCALE_COOKIE, locales, localeNames, switchLocalePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type UI = Content["ui"];

/**
 * Masthead with a Siemens-style mega menu. Each top-level item opens a
 * full-width panel: an intro column, grouped links and an optional featured
 * card. Panels open on hover or click, close on Escape, outside click, link
 * click or route change. Below lg the same data renders as an accordion sheet.
 */
export function Navbar({
  lang,
  navigation,
  ui,
}: {
  lang: Locale;
  navigation: NavItem[];
  ui: UI;
}) {
  const pathname = usePathname();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const close = () => {
    setOpenIndex(null);
    setMobileOpen(false);
  };

  // Close everything whenever the route changes (adjusting state during
  // render, React's recommended alternative to a syncing effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenIndex(null);
    setMobileOpen(false);
  }

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        triggerRefs.current[openIndex]?.focus();
        setOpenIndex(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex]);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenIndex(null), 150);
  };

  // Path without the locale segment, for active-state matching.
  const path = pathname.replace(/^\/(en|id)(?=\/|$)/, "") || "/";
  const isActive = (item: NavItem) =>
    path === item.href ||
    path.startsWith(`${item.href}/`) ||
    (item.href === "/minerva" && path.startsWith("/product/")) ||
    (item.href === "/about" && path === "/news");

  const openItem = openIndex === null ? null : navigation[openIndex];

  return (
    <header className="sticky top-0 z-50" onMouseLeave={scheduleClose} data-analytics-area="header">
      {/* Utility strip */}
      <div className="hidden bg-deep text-on-deep md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-8 px-6 py-2 text-[0.8125rem] lg:px-10">
          <span className="text-on-deep-muted">{ui.common.tagline}</span>
          <Link href="/news" className="text-on-deep transition-colors hover:text-accent-on-deep">
            {ui.common.news}
          </Link>
          <Link href="/contact" className="text-on-deep transition-colors hover:text-accent-on-deep">
            {ui.common.contactUs}
          </Link>
          <LanguageToggle lang={lang} pathname={pathname} label={ui.common.language} tone="deep" />
        </div>
      </div>

      {/* Masthead */}
      <div className="relative border-b border-line bg-surface">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <Link href="/" className="flex items-center" aria-label="Future Tech — home">
            <FutureTechMark />
          </Link>

          <nav aria-label="Main" className="hidden h-10 items-stretch gap-1 lg:flex">
            {navigation.map((item, i) => {
              const open = openIndex === i;
              return (
                <button
                  key={item.href}
                  ref={(el) => {
                    triggerRefs.current[i] = el;
                  }}
                  type="button"
                  aria-expanded={open}
                  aria-controls="mega-panel"
                  // Mouse users already opened it on hover, so a click keeps it
                  // open; keyboard activation (detail 0) toggles.
                  onClick={(e) => setOpenIndex(open && e.detail === 0 ? null : i)}
                  onMouseEnter={() => {
                    cancelClose();
                    setOpenIndex(i);
                  }}
                  className={cn(
                    "flex items-center gap-1.5 border-b-2 px-4 text-[0.9375rem] transition-colors",
                    open || isActive(item)
                      ? "border-accent text-ink-strong"
                      : "border-transparent text-ink hover:text-accent",
                  )}
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden
                    className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
                  />
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Action href="/contact" variant="solid" size="sm">
              {ui.common.requestBriefing}
            </Action>
          </div>

          <div className="flex items-center gap-4 lg:hidden">
            <LanguageToggle lang={lang} pathname={pathname} label={ui.common.language} className="md:hidden" />
            <button
              type="button"
              className="text-ink-strong"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? ui.common.closeMenu : ui.common.openMenu}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Desktop mega panel */}
        {openItem && (
          <>
            <div
              aria-hidden
              className="fixed inset-0 -z-10 hidden animate-[rise_0.2s_ease-out] bg-deep/30 lg:block"
              onClick={() => setOpenIndex(null)}
            />
            <div
              id="mega-panel"
              className="absolute inset-x-0 top-full hidden border-b border-line bg-surface lg:block"
              onMouseEnter={cancelClose}
            >
              {/* Keyed so each item's panel replays the rise. */}
              <MegaPanel key={openItem.href} item={openItem} onNavigate={close} />
            </div>
          </>
        )}

        {/* Mobile sheet */}
        {mobileOpen && <MobileSheet navigation={navigation} ui={ui} onNavigate={close} />}
      </div>
    </header>
  );
}

/** ID / EN pill. Remembers the choice in a cookie so bare URLs resolve to it. */
function LanguageToggle({
  lang,
  pathname,
  label,
  tone = "light",
  className,
}: {
  lang: Locale;
  pathname: string;
  label: string;
  tone?: "light" | "deep";
  className?: string;
}) {
  const deep = tone === "deep";
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex items-center border p-0.5 text-[0.75rem] font-semibold",
        deep ? "border-line-on-deep" : "border-line",
        className,
      )}
    >
      {locales.map((l) => {
        const active = l === lang;
        return (
          <NextLink
            key={l}
            href={switchLocalePath(pathname, l)}
            hrefLang={localeNames[l].htmlLang}
            lang={localeNames[l].htmlLang}
            aria-current={active ? "true" : undefined}
            title={localeNames[l].long}
            onClick={() => {
              document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
            }}
            className={cn(
              "px-2 py-0.5 transition-colors duration-200",
              active
                ? deep
                  ? "bg-on-deep text-deep"
                  : "bg-deep text-on-deep"
                : deep
                  ? "text-on-deep-muted hover:text-on-deep"
                  : "text-ink-muted hover:text-ink-strong",
            )}
          >
            {localeNames[l].short}
          </NextLink>
        );
      })}
    </div>
  );
}

function MegaPanel({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  return (
    <div className="mx-auto grid max-w-7xl animate-rise grid-cols-[minmax(0,17rem)_1fr_auto] gap-12 px-10 py-10">
      <div className="border-r border-line pr-10">
        <p className="type-eyebrow text-accent">{item.label}</p>
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-muted">{item.intro}</p>
        <Link
          href={item.href}
          onClick={onNavigate}
          className="group mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-ink-strong transition-colors hover:text-accent"
        >
          {item.overviewLabel}
          <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid auto-cols-fr grid-flow-col gap-10">
        {item.groups.map((group) => (
          <div key={group.title}>
            <p className="type-eyebrow text-ink-subtle">{group.title}</p>
            <ul
              className={cn(
                "mt-4 border-t border-line",
                group.links.length > 6 && "grid grid-cols-2 gap-x-8",
              )}
            >
              {group.links.map((link) => (
                <li key={link.href + link.label} className="border-b border-line">
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    className="group flex items-start justify-between gap-4 py-3 text-[0.9375rem] text-ink transition-colors hover:text-accent"
                  >
                    <span>
                      {link.label}
                      {link.description && (
                        <span className="mt-0.5 block text-xs text-ink-subtle">{link.description}</span>
                      )}
                    </span>
                    <ArrowRight
                      aria-hidden
                      className="mt-1 h-4 w-4 shrink-0 text-ink-subtle transition-[color,transform] group-hover:translate-x-1 group-hover:text-accent"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {item.featured && (
        <Link
          href={item.featured.href}
          onClick={onNavigate}
          className="group block w-72 border border-line transition-colors hover:border-ink-strong"
        >
          {item.featured.image && (
            <div className="aspect-[16/10] overflow-hidden bg-surface-sunken">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.featured.image} alt="" className="h-full w-full object-cover" />
            </div>
          )}
          <div className="p-5">
            <p className="type-eyebrow text-accent">{item.featured.eyebrow}</p>
            <p className="mt-3 leading-snug text-ink-strong">{item.featured.title}</p>
          </div>
        </Link>
      )}
    </div>
  );
}

function MobileSheet({
  navigation,
  ui,
  onNavigate,
}: {
  navigation: NavItem[];
  ui: UI;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div
      data-analytics-area="mobile_menu"
      className="absolute inset-x-0 top-full h-[100dvh] animate-rise overflow-y-auto border-t border-line bg-surface pb-48 lg:hidden"
    >
      <nav aria-label="Main" className="flex flex-col">
        {navigation.map((item, i) => {
          const open = expanded === i;
          return (
            <div key={item.href} className="border-b border-line">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setExpanded(open ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left text-xl font-light text-ink-strong"
              >
                {item.label}
                <ChevronDown
                  aria-hidden
                  className={cn("h-5 w-5 text-ink-subtle transition-transform duration-200", open && "rotate-180")}
                />
              </button>
              {open && (
                <div className="animate-rise space-y-6 bg-surface-alt px-6 py-6">
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="inline-flex items-center gap-2 font-semibold text-ink-strong"
                  >
                    {item.overviewLabel}
                    <ArrowRight aria-hidden className="h-4 w-4" />
                  </Link>
                  {item.groups.map((group) => (
                    <div key={group.title}>
                      <p className="type-eyebrow text-ink-subtle">{group.title}</p>
                      <ul className="mt-3 space-y-3">
                        {group.links.map((link) => (
                          <li key={link.href + link.label}>
                            <Link href={link.href} onClick={onNavigate} className="text-ink">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
      <div className="px-6 py-8">
        <Action href="/contact" variant="accent" className="w-full" onClick={onNavigate}>
          {ui.common.requestBriefing}
        </Action>
      </div>
    </div>
  );
}
