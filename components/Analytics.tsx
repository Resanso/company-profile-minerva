"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_ID, analyticsEnabled, currentLanguage, track } from "@/lib/analytics";

/**
 * Loads Google Analytics 4 and tracks "Request a briefing" clicks.
 *
 * Instead of wiring every button, one delegated listener catches clicks on
 * any link to the contact page (/en/contact, /id/contact, /contact) — header,
 * hero, footer, mobile menu and every "Discuss…" CTA — and reports where on
 * the page it was clicked. New CTAs are tracked automatically.
 */
export function Analytics() {
  useEffect(() => {
    if (!analyticsEnabled) return;

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const path = new URL(link.href, window.location.href).pathname;
      if (!/^\/(?:en\/|id\/)?contact\/?$/.test(path)) return;

      track("request_briefing_click", {
        cta_location: ctaLocation(link),
        cta_text: link.textContent?.trim().slice(0, 100) || undefined,
        language: currentLanguage(),
      });
    };

    // Capture phase so the event is sent before client-side navigation.
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!analyticsEnabled) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}

/**
 * Where a CTA sits: the nearest `data-analytics-area` (header, mobile_menu,
 * footer_cta, footer), else its section's id (e.g. "home" for the hero),
 * else the page path.
 */
function ctaLocation(link: Element) {
  const area = link.closest<HTMLElement>("[data-analytics-area]")?.dataset.analyticsArea;
  if (area) return area;
  const section = link.closest("section");
  if (section?.id) return section.id;
  return window.location.pathname.replace(/^\/(en|id)/, "") || "/";
}
