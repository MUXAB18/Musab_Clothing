import Link from "next/link";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import "@/app/clothing-sections.css";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="about-hero dark" style={{ paddingBottom: 80 }} aria-labelledby="nf-h">
          <div className="wrap">
            <p className="eyebrow">404</p>
            <h1 id="nf-h">This page could not be found.</h1>
            <p className="lede">The address may be mistyped, or the page has moved.</p>
            <nav aria-label="Where to go next" className="seo-links">
              <Link href="/">Home</Link>
              <Link href="/products">All products</Link>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/quote">Request a quote</Link>
            </nav>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
