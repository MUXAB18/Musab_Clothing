import Trail, { GUIDE_PAGES } from "@/components/Trail";
import Link from "next/link";
import { infoPages } from "@/content/info";
import { getFacts } from "@/lib/settings";
import { seoMeta } from "@/lib/seo/meta";
import SeoExtras from "@/components/seo/SeoExtras";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import BlogIndex from "@/components/BlogIndex";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { sitePosts as allPosts } from "@/lib/seo/blog";

export const generateMetadata = () => seoMeta("/clothing/blog");

export default async function Blog() {
  const posts = await allPosts("clothing");
  const guides = infoPages(await getFacts("clothing")).filter((p) => GUIDE_PAGES.includes(p.path));
  return (
    <>
      <Header />
      <main id="main">
        <section className="blog-hero dark" aria-labelledby="blog-h">
          <Reveal className="wrap">
            <Trail path="/blog" label="Guides" />
            <p className="eyebrow rv-i">Guides</p>
            <h1 id="blog-h">
              <span className="mask"><span style={{ "--d": ".1s" } as React.CSSProperties}>Custom clothing</span></span>{" "}
              <span className="mask"><span style={{ "--d": ".25s" } as React.CSSProperties}>buyer guides</span></span>
            </h1>
            <svg className="ah-thread" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 C 150 4, 300 40, 450 22 S 750 4, 900 22 S 1100 38, 1200 18" /></svg>
            <p className="lede rv-i" style={{ "--d": ".6s" } as React.CSSProperties}>Plain-language guides to help you brief, specify and order custom clothing.</p>
          </Reveal>
        </section>
        <section className="blog-body">
          <div className="wrap">
            <h2 className="sr-only">All guides</h2>
            <BlogIndex posts={posts.map(({ slug, topic, title, excerpt, minutes }) => ({ slug, topic, title, excerpt, minutes }))} />
            <nav className="seo-links" aria-label="Buyer guides">{guides.map((p) => <Link key={p.path} href={p.path}>{p.label}</Link>)}</nav>
          </div>
        </section>
        <SeoExtras path="/clothing/blog" />
      </main>
      <SiteFooter />
    </>
  );
}
