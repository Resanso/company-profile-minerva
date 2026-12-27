import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/motion";
import { PageTransition } from "@/components/motion/PageTransition";
import { getContent } from "@/data/content";
import { buildNavigation } from "@/data/navigation";
import { isLocale, type Locale } from "@/lib/i18n";

/** Shared chrome for every public page: mega-menu masthead and footer. */
export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const content = getContent(locale);
  const navigation = buildNavigation(content);

  return (
    <MotionProvider>
      <PageTransition />
      <div className="bg-surface">
        <Navbar lang={locale} navigation={navigation} ui={content.ui} />
        <main>{children}</main>
        <Footer navigation={navigation} ui={content.ui} />
      </div>
    </MotionProvider>
  );
}
