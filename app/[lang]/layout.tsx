import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, Orbitron } from "next/font/google";
import "../globals.css";
import { generateMetadata as buildMetadata, getOrganizationSchema } from "@/lib/seo";
import { isLocale, locales, localeNames } from "@/lib/i18n";
import { getContent } from "@/data/content";
import { Analytics } from "@/components/Analytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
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
    <html lang={localeNames[lang].htmlLang} className={`${inter.variable} ${orbitron.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
