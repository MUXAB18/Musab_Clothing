import { notFound } from "next/navigation";
import { mainUrl } from "@/config/businesses";
import { loadSite, priceText } from "@/lib/site-page";
import { seoMeta } from "@/lib/seo/meta";
import SeoExtras, { BuiltIn } from "@/components/seo/SeoExtras";
import { productCopy, toBlocks } from "@/lib/content";
import * as Clothing from "@/components/sites/clothing/Inner";

type Props = { params: Promise<{ site: string; id: string }> };
async function load(params: Props["params"]) {
  const s = await loadSite(params), { id } = await params;
  const p = s.b.products.find((x) => x.id === id);
  if (!p) notFound();
  return { ...s, p, copy: await productCopy(s.slug, p.id) };
}
export async function generateMetadata({ params }: Props) {
  const { slug, p } = await load(params);
  return seoMeta(`/${slug}/products/${p.id}`);
}
export default async function ProductPage({ params }: Props) {
  const { slug, b, p, facts, copy } = await load(params);
  const cat = b.categories.find((c) => c.id === p.category)!;
  const url = `${mainUrl()}/products/${p.id}`;
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: p.name, description: copy?.excerpt || p.tagline, url, category: cat.label, material: p.material,
    brand: { "@type": "Brand", name: b.name }, manufacturer: { "@type": "Organization", name: b.name },
    ...(p.image ? { image: `${mainUrl()}${p.image}` } : {}),
  };
  return (
    <>
      <Clothing.ProductView b={b} c={cat} p={p} facts={facts} price={priceText(facts, p)} copy={copy ? toBlocks(copy.body) : []} />
      <BuiltIn path={`/${slug}/products/${p.id}`} id="product" data={ld} />
      <SeoExtras path={`/${slug}/products/${p.id}`} />
    </>
  );
}
