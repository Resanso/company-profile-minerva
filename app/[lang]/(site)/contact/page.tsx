import { pageContext, pageMetadata, type LangParams } from "@/lib/page";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { ContactForm } from "@/components/ContactForm";

export async function generateMetadata({ params }: LangParams) {
  const { lang, c } = await pageContext(params);
  return pageMetadata(lang, "/contact", c.ui.contactPage.title, c.ui.contactPage.lead);
}

export default async function ContactPage({ params }: LangParams) {
  const { c } = await pageContext(params);
  const t = c.ui.contactPage;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.lead}
        homeLabel={c.ui.common.home}
        breadcrumb={[{ label: t.eyebrow, href: "/contact" }]}
      />
      <Section id="contact" tone="light">
        <ContactForm t={c.ui.contact} />
      </Section>
    </>
  );
}
