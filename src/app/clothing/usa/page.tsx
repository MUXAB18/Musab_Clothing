import MarketView from "@/components/market/MarketView";
import UsFlag from "@/components/market/UsFlag";
import { seoMeta } from "@/lib/seo/meta";

export const generateMetadata = () => seoMeta("/clothing/usa");

export default function Usa() {
  return <MarketView market={{ path: "/usa", flag: <UsFlag />, destination: "the USA", place: "United States", brands: "US brands", buyers: "US buyers", order: "US order", company: "Your company name or RN", sizes: "US size chart" }} />;
}
