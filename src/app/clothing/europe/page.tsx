import MarketView from "@/components/market/MarketView";
import EuFlag from "@/components/market/EuFlag";
import { seoMeta } from "@/lib/seo/meta";

export const generateMetadata = () => seoMeta("/clothing/europe");

export default function Europe() {
  return <MarketView market={{ path: "/europe", flag: <EuFlag />, destination: "Europe", place: "Europe", brands: "European brands", buyers: "European buyers", order: "European order", company: "Your company name", sizes: "EU or UK size chart" }} />;
}
