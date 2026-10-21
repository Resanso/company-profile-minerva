import { notFound } from "next/navigation";
import { enContent } from "@/data/content";
import { pageContext, pageMetadata } from "@/lib/page";
import { fill } from "@/lib/i18n";
import { PageHero } from "@/components/ui/page-hero";
import { Action } from "@/components/ui/action";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";

type Params = { params: Promise<{ lang: string; id: string }> };

export function generateStaticParams() {
  return enContent.products.map((product) => ({ id: product.id.toString() }));
}

export async function generateMetadata({ params }: Params) {
  const { id } = await params;
  const { lang, c } = await pageContext(params);
  const product = c.products.find((p) => p.id === parseInt(id, 10));
  if (!product) return {};
  return pageMetadata(lang, `/product/${id}`, product.title, product.oneLiner);
}

/** MINERVA capability detail: statement, demo footage, capabilities and use cases. */
export default async function ProductPage({ params }: Params) {
  const { id } = await params;
  const { c } = await pageContext(params);
  const t = c.ui.minerva;
  const product = c.products.find((p) => p.id === parseInt(id, 10));
  if (!product) notFound();

  return (
    <>
      <PageHero
        eyebrow={fill(t.capabilityLabel, { n: String(product.id).padStart(2, "0") })}
        title={product.title}
        lead={product.oneLiner}
        homeLabel={c.ui.common.home}
        breadcrumb={[
          { label: "MINERVA", href: "/minerva" },
          { label: product.title, href: `/product/${product.id}` },
        ]}
      />

      {/* Demo */}
      <div className="bg-deep">
        <Reveal className="mx-auto w-full max-w-7xl px-6 py-16 md:py-20 lg:px-10">
          <div className="aspect-video w-full overflow-hidden bg-black">
            <video autoPlay muted loop playsInline className="h-full w-full object-contain">
              <source src={`/videos/feat-${product.id}.mp4`} type="video/mp4" />
            </video>
          </div>
        </Reveal>
      </div>

      {/* Detail */}
      <div className="mx-auto w-full max-w-7xl px-6 py-20 md:py-28 lg:px-10">
        <div className="grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-2">
          {[
            { title: t.keyCapabilities, items: product.keyFeatures },
            { title: t.whereItApplies, items: product.useCases },
          ].map((list) => (
            <div key={list.title}>
              <h2 className="type-title font-light">{list.title}</h2>
              <RevealGroup className="mt-8 border-t border-line">
                {list.items.map((item) => (
                  <RevealItem key={item} className="border-b border-line py-5 leading-relaxed text-ink-muted">
                    {item}
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 sm:flex-row">
          <Action href="/contact" variant="accent">
            {t.discuss}
          </Action>
          <Action href="/minerva" variant="outline">
            {t.backToMinerva}
          </Action>
        </div>
      </div>
    </>
  );
}
