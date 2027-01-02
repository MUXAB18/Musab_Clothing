import { redirect } from "next/navigation";
import { safeSeoNext, seoUser } from "@/lib/seo/auth";
import SignInScreen, { type Showcase } from "@/components/admin/SignInScreen";
import { seoLogin } from "../actions/auth";

export const metadata = { title: "SEO panel sign in" };

const SEO: Showcase = {
  account: "SEO panel",
  lede: "Page titles, blog posts, redirects and search settings for your clothing website.",
  chart: "SEO report", series: ["Optimised", "All pages"],
  ring: "Sections", parts: ["Clothing", "Blog"], shares: [70, 30],
  logo: { src: "/logo-musab-clothing-dark.png", alt: "Musab Clothing" },
};

export default async function SeoLogin({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeSeoNext((await searchParams).next);
  if (await seoUser().catch(() => null)) redirect(next);
  return <SignInScreen show={SEO} next={next} signIn={seoLogin} />;
}
