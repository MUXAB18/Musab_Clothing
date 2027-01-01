import { loadSite, type SiteParams } from "@/lib/site-page";
import { seoMeta } from "@/lib/seo/meta";
import SeoExtras from "@/components/seo/SeoExtras";
import * as Clothing from "@/components/sites/clothing/Inner";

export async function generateMetadata({ params }: SiteParams) {
  return seoMeta(`/${(await loadSite(params)).slug}/contact`);
}
export default async function Contact({ params }: SiteParams) {
  const { slug, facts } = await loadSite(params);
  return (
    <>
      <Clothing.ContactView facts={facts} />
      <SeoExtras path={`/${slug}/contact`} />
    </>
  );
}
