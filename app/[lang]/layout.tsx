import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IBM_Plex_Mono, Inter, Orbitron } from "next/font/google";
import "../globals.css";
import { generateMetadata as buildMetadata, getOrganizationSchema } from "@/lib/seo";
import { isLocale, locales, localeNames } from "@/lib/i18n";
import { getContent } from "@/data/content";
import { Analytics } from "@/components/Analytics";

// The optical-size axis gives the large headlines Inter's display cut.
const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

// Technical labels (type-eyebrow).
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

// MINERVA product names only (font-minerva).
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { ui } = getContent(lang);
  return {
    ...buildMetadata({ lang, description: ui.meta.siteDescription }),
    title: ui.meta.siteTitle,
  };
}

/** Root layout, one per locale so <html lang> is always correct. */
export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const organizationSchema = getOrganizationSchema();

  return (
    <html lang={localeNames[lang].htmlLang} className={`${inter.variable} ${plexMono.variable} ${orbitron.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* Reveals start hidden; show everything when scripts are off. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="clip-path"],[style*="translateY"]{opacity:1!important;clip-path:none!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
