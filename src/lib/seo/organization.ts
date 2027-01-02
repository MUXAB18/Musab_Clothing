import { GROUP_NAME, mainUrl } from "@/config/businesses";
import { factory } from "@/config/site";

/** One name for the company across every block, so they are read as the same business. */
export const orgId = () => `${mainUrl()}/#organization`;
export const websiteId = () => `${mainUrl()}/#website`;

/** The company as search engines and AI answers read it. Only facts the owner has given. */
export const organization = (name: string, email: string, telephone: string, description: string) => ({
  "@context": "https://schema.org", "@type": "Organization", "@id": orgId(), name, legalName: GROUP_NAME, url: mainUrl(), email, ...(telephone ? { telephone } : {}), description,
  logo: `${mainUrl()}/logo-musab-clothing-dark.png`, foundingDate: String(factory.since), areaServed: factory.exports,
  knowsAbout: ["Custom clothing manufacturing", "Private label clothing", "OEM apparel manufacturing", "Cut and sew", "Embroidery", "Screen printing", "Sublimation printing"],
  address: { "@type": "PostalAddress", addressLocality: "Sialkot", addressCountry: "PK" },
});
