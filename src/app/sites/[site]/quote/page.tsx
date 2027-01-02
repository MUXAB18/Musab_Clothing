import Trail from "@/components/Trail";
import { loadSite, type SiteParams } from "@/lib/site-page";
import { seoMeta } from "@/lib/seo/meta";
import SeoExtras from "@/components/seo/SeoExtras";
import * as Clothing from "@/components/sites/clothing/Inner";

export async function generateMetadata({ params }: SiteParams) {
  return seoMeta(`/${(await loadSite(params)).slug}/quote`);
}
export default async function Quote({ params, searchParams }: SiteParams & { searchParams: Promise<{ product?: string }> }) {
  const { slug, facts } = await loadSite(params);
  // A style card links here with its name; it is only ever shown back inside the form field.
  const asked = (await searchParams).product;
  const product = typeof asked === "string" ? asked.replace(/[.\n]/g, " ").trim().slice(0, 80) : "";
  return (
    <div className="cs s-quotepage dark">
      <div className="wrap"><Trail path="/quote" label="Request a quote" /></div>
      <h1 className="sr-only">Request a quote</h1>
      <Clothing.Quote key={product} facts={facts} details={product ? `Product: ${product}. ` : undefined} />
      <SeoExtras path={`/${slug}/quote`} />
    </div>
  );
}
