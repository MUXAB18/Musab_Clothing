import { loadSite, type SiteParams } from "@/lib/site-page";
import { seoMeta } from "@/lib/seo/meta";
import SeoExtras from "@/components/seo/SeoExtras";
import * as Clothing from "@/components/sites/clothing/Inner";
import { getContent } from "@/lib/seo/store";

export async function generateMetadata({ params }: SiteParams) {
  return seoMeta(`/${(await loadSite(params)).slug}/process`);
}
export default async function Process({ params }: SiteParams) {
  const { slug, b, facts } = await loadSite(params);
  const process = (await getContent())[`/${slug}/process`]?.steps ?? b.process;
  return (
    <>
      <Clothing.ProcessView steps={process} facts={facts} />
      <SeoExtras path={`/${slug}/process`} />
    </>
  );
}
