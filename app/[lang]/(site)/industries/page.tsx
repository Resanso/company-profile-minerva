import { pageContext, pageMetadata, type LangParams } from "@/lib/page";
import { PageHero } from "@/components/ui/page-hero";
import { IndustriesSection } from "@/components/IndustriesSection";
import { ApplicationsSection } from "@/components/ApplicationsSection";

export async function generateMetadata({ params }: LangParams) {
  const { lang, c } = await pageContext(params);
  return pageMetadata(lang, "/industries", c.ui.industriesPage.eyebrow, c.ui.industriesPage.lead);
}

/** Industries — brief page 10, with the application categories (page 09) beneath. */
export default async function IndustriesPage({ params }: LangParams) {
  const { c } = await pageContext(params);
  const t = c.ui.industriesPage;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.lead}
        homeLabel={c.ui.common.home}
        breadcrumb={[{ label: t.eyebrow, href: "/industries" }]}
      />
      <IndustriesSection c={c} header={false} />
      <ApplicationsSection c={c} />
    </>
  );
}
