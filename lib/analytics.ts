/**
 * Google Analytics 4 helpers. GA only loads in production (see
 * components/Analytics.tsx), so `track` is a no-op in development.
 *
 * Events sent by the site:
 *   request_briefing_click — any click on a link to /contact
 *     params: cta_location (section/header/footer), cta_text, language
 *   generate_lead          — contact form submitted successfully
 *     params: form ("contact"), language
 * Page views (daily / weekly / monthly traffic) are GA4's automatic
 * page_view, including client-side navigations (enhanced measurement).
 */

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-Z33MD36LG2";

export const analyticsEnabled = process.env.NODE_ENV === "production" && GA_ID !== "";

type Gtag = (command: "event" | "config" | "js", target: string | Date, params?: Record<string, unknown>) => void;

export function track(event: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (!gtag) return;
  gtag("event", event, params);
}

/** Current locale from the URL (/en/... or /id/...). */
export function currentLanguage() {
  if (typeof window === "undefined") return undefined;
  return window.location.pathname.split("/")[1] || undefined;
}
