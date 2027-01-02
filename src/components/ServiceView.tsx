import Trail from "@/components/Trail";
import Link from "next/link";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import SeoExtras, { BuiltIn } from "@/components/seo/SeoExtras";
import { mainUrl } from "@/config/businesses";
import { isService } from "@/content/services";
import { factory } from "@/config/site";
import { orgId } from "@/lib/seo/organization";
import { servicePages, type ServicePageContent } from "@/content/services";

export default function ServiceView({ page }: { page: ServicePageContent }) {
  return (
    <>
      <Header />
      <main id="main">
        <section className="about-hero dark" style={{ paddingBottom: 80 }} aria-labelledby="svc-h">
          <div className="wrap">
            <Trail path={page.path} label={page.label} />
            <p className="eyebrow">{page.label}</p>
            <h1 id="svc-h">{page.heading}</h1>
            <p className="lede">{page.answer}</p>
          </div>
        </section>
        <section className="about-sec" aria-label="Questions and answers">
          <div className="wrap narrow prose">
            {page.sections.map((s) => <div key={s.h}><h2>{s.h}</h2><p>{s.p}</p>{s.link && <p><Link href={s.link.href} style={{ textDecoration: "underline" }}>{s.link.label}</Link></p>}</div>)}
            {page.related && <nav className="seo-links" aria-label="Related pages">{page.related.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>}
            {page.updated && <p><small>Written by Musab Clothing, Sialkot, Pakistan. Updated {page.updated}. <Link href="/about">About the factory</Link> · <Link href="/contact">Contact</Link></small></p>}
          </div>
        </section>
        {!page.plain && <section className="dark prod-cta" aria-labelledby="svc-cta">
          <div className="wrap">
            <h2 id="svc-cta">Tell us what you need made.</h2>
            <Link className="pquote" href={page.quote ?? "/quote"}>Request a quote</Link>
            <nav aria-label="More services" style={{ marginTop: 40, display: "flex", flexWrap: "wrap", gap: 20 }}>
              {servicePages.filter((p) => p.path !== page.path).map((p) => <Link key={p.path} href={p.path}>{p.label}</Link>)}
              <Link href="/products">All products</Link>
            </nav>
          </div>
        </section>}
        {isService(page.path) && <BuiltIn path={`/clothing${page.path}`} id="service" data={{ "@context": "https://schema.org", "@type": "Service", name: page.heading, description: page.description, url: `${mainUrl()}${page.path}`, provider: { "@type": "Organization", "@id": orgId(), name: "Musab Clothing", url: mainUrl() }, areaServed: factory.exports }} />}
        {page.path === "/faq" && <BuiltIn path="/clothing/faq" id="faq" data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: page.sections.map((s) => ({ "@type": "Question", name: s.h, acceptedAnswer: { "@type": "Answer", text: s.p } })) }} />}
        <SeoExtras path={`/clothing${page.path}`} />
      </main>
      <SiteFooter />
    </>
  );
}
