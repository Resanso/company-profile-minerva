"use client";

import { useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Link } from "@/components/ui/link";
import { Action } from "@/components/ui/action";
import { FutureTechMark } from "@/components/brand/FutureTechMark";
import { MinervaWordmark } from "@/components/brand/MinervaWordmark";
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
 *
 * On the home page it lies over the hero film: transparent at the top, a dark
 * tint once the page moves, and solid when a menu is open or the hero is past.
 * Its height is --nav-h (globals.css); HomeHero pulls itself up by the same.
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

  // 0 = at the top, 1 = moving over the hero, 2 = past the hero.
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY < 16 ? 0 : window.scrollY < window.innerHeight - 72 ? 1 : 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const overFilm = path === "/" && scroll < 2 && openIndex === null && !mobileOpen;

  const openItem = openIndex === null ? null : navigation[openIndex];

  return (
    <header className="sticky top-0 z-50" onMouseLeave={scheduleClose} data-analytics-area="header">
      <div
        className={cn(
          "relative border-b transition-colors duration-300",
          !overFilm
            ? "border-line bg-surface"
            : scroll === 0
              ? "border-transparent bg-transparent"
              : "border-white/15 bg-deep/85",
        )}
      >
        <div className="mx-auto flex h-[calc(var(--nav-h)-1px)] max-w-site items-center justify-between gap-6 px-6 lg:px-10">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Future Tech — home">
            <FutureTechMark onDark={overFilm} />
          </Link>

          <nav aria-label="Main" className="hidden h-full items-stretch gap-7 lg:flex xl:gap-9">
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
                    "group/nav relative flex items-center text-[0.9375rem] tracking-[-0.01em] transition-colors duration-200",
                    // The button is as tall as the bar, so the focus ring goes on the label.
                    "focus-visible:outline-none",
                    overFilm ? "text-white" : "text-ink-strong",
                  )}
                >
                  <span className="outline-offset-[6px] outline-current group-focus-visible/nav:outline-2">
                    {item.href === "/minerva" ? <MinervaWordmark /> : item.label}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-0 bottom-5 h-px origin-left bg-current transition-transform duration-300 ease-out",
                      open || isActive(item) ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100",
                    )}
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 lg:gap-6">
            <Link
              href="/news"
              className={cn(
                "hidden text-[0.9375rem] tracking-[-0.01em] underline-offset-[6px] hover:underline xl:block",
                overFilm ? "text-white" : "text-ink-strong",
              )}
            >
              {ui.common.news}
            </Link>
            <LanguageToggle lang={lang} pathname={pathname} label={ui.common.language} tone={overFilm ? "deep" : "light"} />
            <Action href="/contact" variant={overFilm ? "light" : "solid"} size="sm" className="hidden lg:inline-flex">
              {ui.common.requestBriefing}
            </Action>
            <button
              type="button"
              className={cn("-mr-2 grid h-11 w-11 place-items-center lg:hidden", overFilm ? "text-white" : "text-ink-strong")}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? ui.common.closeMenu : ui.common.openMenu}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X strokeWidth={1.5} className="h-6 w-6" /> : <Menu strokeWidth={1.5} className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Desktop mega panel */}
        {openItem && (
          <>
            <div
              aria-hidden
              className="fixed inset-0 -z-10 hidden animate-[rise_0.2s_ease-out] bg-deep/30 lg:block"
              // Inside <header>, so the header's own mouseleave never fires here.
              onMouseEnter={scheduleClose}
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
        "flex items-center border font-mono text-[0.6875rem] font-medium",
        deep ? "border-white/35" : "border-line-strong",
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
              "grid min-h-10 min-w-10 place-items-center px-2 lg:min-h-7 lg:min-w-0 transition-colors duration-200",
              active
                ? deep
                  ? "bg-on-deep text-deep"
                  : "bg-deep text-on-deep"
                : deep
                  ? "text-white/80 hover:text-white"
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
    <div
      className={cn(
        "mx-auto grid max-w-site animate-rise gap-12 px-10 py-10",
        item.featured ? "grid-cols-[minmax(0,17rem)_1fr_auto]" : "grid-cols-[minmax(0,17rem)_1fr]",
      )}
    >
      <div className="border-r border-line pr-10">
        {item.href === "/minerva" ? <MinervaWordmark className="h-4 text-ink-strong" /> : <p className="type-eyebrow text-accent">{item.label}</p>}
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-muted">{item.intro}</p>
        <Link
          href={item.href}
          onClick={onNavigate}
          className="group mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink-strong transition-colors hover:text-accent"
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
      className="absolute inset-x-0 top-full h-[calc(100dvh-var(--nav-h))] animate-rise overflow-y-auto overscroll-contain border-t border-line bg-surface lg:hidden"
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
                className="flex w-full items-center justify-between px-6 py-5 text-left text-2xl tracking-tight text-ink-strong"
              >
                {item.href === "/minerva" ? <MinervaWordmark className="my-[0.4375rem] h-[1.125rem]" /> : item.label}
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
                    className="inline-flex items-center gap-2 py-2 font-medium text-ink-strong"
                  >
                    {item.overviewLabel}
                    <ArrowRight aria-hidden className="h-4 w-4" />
                  </Link>
                  {item.groups.map((group) => (
                    <div key={group.title}>
                      <p className="type-eyebrow text-ink-subtle">{group.title}</p>
                      <ul className="mt-2">
                        {group.links.map((link) => (
                          <li key={link.href + link.label}>
                            <Link href={link.href} onClick={onNavigate} className="block py-2.5 text-ink">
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
      <div className="px-6 pb-12 pt-8">
        <Link href="/news" onClick={onNavigate} className="mb-6 inline-block py-2 text-ink-strong underline underline-offset-4">
          {ui.common.news}
        </Link>
        <Action href="/contact" variant="solid" arrow className="w-full" onClick={onNavigate}>
          {ui.common.requestBriefing}
        </Action>
      </div>
    </div>
  );
}
