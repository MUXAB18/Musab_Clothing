import type { Metadata } from "next";
import Chrome from "@/components/sites/Chrome";
import "@/app/clothing-sections.css";
import { SLUGS, mainUrl } from "@/config/businesses";
import { loadSite, type SiteParams } from "@/lib/site-page";

// These pages are built in advance and served from the cache, refreshed every minute (see the root layout).
export const generateStaticParams = () => SLUGS.map((site) => ({ site }));

export async function generateMetadata({ params }: SiteParams): Promise<Metadata> {
  const { slug, b } = await loadSite(params);
  return {
    metadataBase: new URL(mainUrl()),
    title: { absolute: `${b.headline} in Sialkot, Pakistan | ${b.name}`, template: `%s | ${b.name}` },
    description: b.description,
    openGraph: { title: b.name, description: b.description, url: mainUrl(), type: "website", siteName: b.name },
  };
}

export default async function SiteLayout({ children, params }: { children: React.ReactNode } & SiteParams) {
  await loadSite(params); // 404 for any other category
  return <Chrome>{children}</Chrome>;
}
