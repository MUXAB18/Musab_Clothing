import { notFound } from "next/navigation";
import { businesses, mainUrl, productPath } from "@/config/businesses";
import { factory } from "@/config/site";
import { orgId } from "@/lib/seo/organization";
import { loadSite, priceText } from "@/lib/site-page";
import { seoMeta } from "@/lib/seo/meta";
import SeoExtras, { BuiltIn } from "@/components/seo/SeoExtras";
import { productCopy, toBlocks } from "@/lib/content";
import { productSeo } from "@/content/productSeo";
import * as Clothing from "@/components/sites/clothing/Inner";

type Props = { params: Promise<{ site: string; id: string }> };
async function load(params: Props["params"]) {
  const s = await loadSite(params), { id } = await params;
  const p = s.b.products.find((x) => x.id === id);
  if (!p) notFound();
  return { ...s, p, copy: await productCopy(s.slug, p.id) };
}
export const generateStaticParams = () => businesses.clothing.products.map((p) => ({ id: p.id }));
export async function generateMetadata({ params }: Props) {
  const { slug, p } = await load(params);
  return seoMeta(`/${slug}/products/${p.id}`);
}
export default async function ProductPage({ params }: Props) {
  const { slug, b, p, facts, copy } = await load(params);
  const cat = b.categories.find((c) => c.id === p.category)!;
  const url = `${mainUrl()}${productPath(p.id)}`;
  // Made to order and quoted, so it is a manufacturing service. A Product would need a price or reviews we do not have.
  const ld = {
    "@context": "https://schema.org", "@type": "Service", name: productSeo[p.id]?.h1 ?? `Custom ${p.name.toLowerCase()} manufacturing`, serviceType: "Custom clothing manufacturing",
    description: copy?.excerpt || productSeo[p.id]?.description || p.tagline, url, category: cat.label,
    provider: { "@type": "Organization", "@id": orgId(), name: b.name, url: mainUrl() }, areaServed: factory.exports,
    ...(p.image ? { image: `${mainUrl()}${p.image}` } : {}),
  };
  return (
    <>
      <Clothing.ProductView b={b} c={cat} p={p} facts={facts} price={priceText(facts, p)} copy={copy ? toBlocks(copy.body) : []} />
      <BuiltIn path={`/${slug}/products/${p.id}`} id="service" data={ld} />
      <SeoExtras path={`/${slug}/products/${p.id}`} />
    </>
  );
}
