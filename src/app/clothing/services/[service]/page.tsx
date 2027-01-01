import { notFound } from "next/navigation";
import ServiceView from "@/components/ServiceView";
import { servicePage } from "@/content/services";
import { seoMeta } from "@/lib/seo/meta";

type Props = { params: Promise<{ service: string }> };
const load = async (params: Props["params"]) => servicePage(`/services/${(await params).service}`) ?? notFound();
export async function generateMetadata({ params }: Props) {
  return seoMeta(`/clothing${(await load(params)).path}`);
}
export default async function Service({ params }: Props) {
  return <ServiceView page={await load(params)} />;
}
