import { productPath } from "@/config/businesses";
import Trail from "@/components/Trail";
import StyleRange from "@/components/StyleRange";
import { styles } from "@/content/styles";
import { seoMeta } from "@/lib/seo/meta";
import SeoExtras from "@/components/seo/SeoExtras";
import type { Metadata } from "next";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import { getFacts } from "@/lib/settings";
import { clothingGarments } from "@/lib/catalog";

export const generateMetadata = () => seoMeta("/clothing/products");

// [garment id, style picture]; the middle column sits lower, see .prod-wall in globals.css
const WALL = [["blazer", "single-breasted"], ["denim", "trucker-jacket"], ["industrial", "work-jacket"], ["hoodie", "pullover-hoodie"], ["track", "full-zip-track-jacket"], ["scrubs", "v-neck-scrub-top"]];

// shown last on this page, in this order
const LAST = ["industrial", "scrubs", "blazer", "denim"];

const D = (s: string) => ({ "--d": s }) as React.CSSProperties;

export default async function Products() {
  const [f, products] = await Promise.all([getFacts("clothing"), clothingGarments()]);
  const listed = products.filter((p) => styles[p.id]).sort((a, b) => LAST.indexOf(a.id) - LAST.indexOf(b.id));
  const site = { minOrder: f.moq, sampleDays: f.sampleDays, leadWeeks: f.leadWeeks };
  return (
    <>
      <Header />
      <main id="main">
        <section className="about-hero dark prod-hero" aria-labelledby="prod-top">
          <Reveal className="wrap">
            <div>
            <Trail path="/products" label="Products" />
            <p className="eyebrow rv-i">Products</p>
            <h1 id="prod-top">
              <span className="mask"><span style={D(".1s")}>Custom garments,</span></span>{" "}
              <span className="mask"><span style={D(".25s")}>made to your</span></span>{" "}
              <span className="mask"><span style={D(".4s")}>specification.</span></span>
            </h1>
            <p className="lede rv-i" style={D(".6s")}>{products.length} custom garments across streetwear, uniforms and sportswear, made in Sialkot, Pakistan. Open Fabric and details to try colours and check the fabric, weight and decoration options.</p>
            <ul className="prod-facts rv-i" style={D(".75s")}>
              <li><b>{site.minOrder}</b><span>pieces minimum per style</span></li>
              <li><b>{site.sampleDays} days</b><span>to a first sample</span></li>
              <li><b>{site.leadWeeks} weeks</b><span>bulk production</span></li>
            </ul>
            </div>
            <ul className="prod-wall">
              {WALL.map(([id, pic], i) => {
                const name = products.find((p) => p.id === id)?.name;
                return name && (
                  <li key={id} className="rv-i" style={D(`${0.2 + i * 0.09}s`)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <a href={`#st-${id}`}><img src={`/styles/${pic}-front.webp`} alt="" width={1000} height={1100} fetchPriority="low" /><span>{name}</span></a>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </section>

        <section id="styles" className="st-sec" aria-labelledby="st-h">
          <div className="wrap">
            <p className="eyebrow">Styles we make</p>
            <h2 id="st-h">Many kinds of every garment</h2>
            <nav className="st-jump" aria-label="Jump to a garment">{listed.map((p) => <a key={p.id} href={`#st-${p.id}`}>{p.name}</a>)}</nav>
            {listed.map((p) => (
              <div key={p.id} id={`st-${p.id}`} className="st-type">
                <h3>{p.name} <a href={productPath(p.id)}><span className="sr-only">{p.name} </span>Fabric and details</a></h3>
                <StyleRange id={p.id} />
              </div>
            ))}
            <p className="seo-links"><a href="/tracksuits">Tracksuits</a></p>
          </div>
        </section>
        <SeoExtras path="/clothing/products" />
      </main>
      <SiteFooter />
    </>
  );
}
