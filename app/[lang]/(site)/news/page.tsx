import { pageContext, pageMetadata, type LangParams } from "@/lib/page";
import { PageHero } from "@/components/ui/page-hero";
import { NewsSection } from "@/components/home/NewsSection";
import { PressSection } from "@/components/PressSection";

export async function generateMetadata({ params }: LangParams) {
  const { lang, c } = await pageContext(params);
  return pageMetadata(lang, "/news", c.ui.newsPage.title, c.ui.newsPage.lead);
}

export default async function NewsPage({ params }: LangParams) {
  const { lang, c } = await pageContext(params);
  const t = c.ui.newsPage;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.lead}
        homeLabel={c.ui.common.home}
        breadcrumb={[{ label: t.eyebrow, href: "/news" }]}
      />
      <NewsSection c={c} header={false} />
      <PressSection c={c} lang={lang} />
    </>
  );
}
