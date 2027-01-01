import ServiceView from "@/components/ServiceView";
import { servicePage } from "@/content/services";
import { seoMeta } from "@/lib/seo/meta";

export const generateMetadata = () => seoMeta("/clothing/private-label");
export default function PrivateLabel() {
  return <ServiceView page={servicePage("/private-label")!} />;
}
