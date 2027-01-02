import Link from "next/link";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import SeoExtras from "@/components/seo/SeoExtras";
import { servicePages, type ServicePageContent } from "@/content/services";

export default function ServiceView({ page }: { page: ServicePageContent }) {
  return (
    <>
      <Header />
      <main id="main">
        <section className="about-hero dark" style={{ paddingBottom: 80 }} aria-labelledby="svc-h">
          <div className="wrap">
            <p className="eyebrow">{page.label}</p>
            <h1 id="svc-h">{page.heading}</h1>
            <p className="lede">{page.answer}</p>
          </div>
        </section>
        <section className="about-sec" aria-label="Questions and answers">
          <div className="wrap narrow prose">
            {page.sections.map((s) => <div key={s.h}><h2>{s.h}</h2><p>{s.p}</p>{s.link && <p><Link href={s.link.href} style={{ textDecoration: "underline" }}>{s.link.label}</Link></p>}</div>)}
          </div>
        </section>
        {!page.plain && <section className="dark prod-cta" aria-labelledby="svc-cta">
          <div className="wrap">
            <h2 id="svc-cta">Tell us what you need made.</h2>
            <Link className="pquote" href="/quote">Request a quote</Link>
            <nav aria-label="More services" style={{ marginTop: 40, display: "flex", flexWrap: "wrap", gap: 20 }}>
              {servicePages.filter((p) => p.path !== page.path).map((p) => <Link key={p.path} href={p.path}>{p.label}</Link>)}
              <Link href="/products">All products</Link>
            </nav>
          </div>
        </section>}
        <SeoExtras path={`/clothing${page.path}`} />
      </main>
      <SiteFooter />
    </>
  );
}
