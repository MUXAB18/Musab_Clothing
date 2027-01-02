import { notFound } from "next/navigation";
import ServiceView from "@/components/ServiceView";
import { infoPages } from "@/content/info";
import { seoMeta } from "@/lib/seo/meta";
import { getFacts } from "@/lib/settings";

type Props = { params: Promise<{ page: string }> };
const load = async (params: Props["params"]) => {
  const path = `/${(await params).page}`;
  return infoPages(await getFacts("clothing")).find((p) => p.path === path) ?? notFound();
};
export async function generateMetadata({ params }: Props) {
  return seoMeta(`/clothing${(await load(params)).path}`);
}
export default async function Info({ params }: Props) {
  return <ServiceView page={await load(params)} />;
}
