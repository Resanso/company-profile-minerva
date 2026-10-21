import { pageContext, pageMetadata, type LangParams } from "@/lib/page";
import { PageHero } from "@/components/ui/page-hero";
import { Action } from "@/components/ui/action";

export async function generateMetadata({ params }: LangParams) {
  const { lang, c } = await pageContext(params);
  return { ...pageMetadata(lang, "/blog", c.ui.blog.eyebrow), robots: "noindex, follow" };
}

export default async function BlogPage({ params }: LangParams) {
  const { c } = await pageContext(params);
  const t = c.ui.blog;

  return (
    <PageHero
      eyebrow={t.eyebrow}
      title={t.title}
      lead={t.lead}
      actions={
        <Action href="/" variant="outline">
          {c.ui.common.backToHome}
        </Action>
      }
    />
  );
}
