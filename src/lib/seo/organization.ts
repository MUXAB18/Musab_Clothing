import { GROUP_NAME, mainUrl } from "@/config/businesses";
import { factory } from "@/config/site";

/** The company as search engines and AI answers read it. Only facts the owner has given. */
export const organization = (name: string, email: string, description: string) => ({
  "@context": "https://schema.org", "@type": "Organization", name, legalName: GROUP_NAME, url: mainUrl(), email, description,
  logo: `${mainUrl()}/logo-musab-clothing-dark.png`, foundingDate: String(factory.since), areaServed: factory.exports,
  address: { "@type": "PostalAddress", addressLocality: "Sialkot", addressCountry: "PK" },
});
