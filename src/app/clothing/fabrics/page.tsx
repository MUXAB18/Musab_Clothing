import { preload } from "react-dom";
import Trail from "@/components/Trail";
import { seoMeta } from "@/lib/seo/meta";
import SeoExtras from "@/components/seo/SeoExtras";
import type { Metadata } from "next";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import FabricStudio from "@/components/FabricStudio";
import FabricLibrary from "@/components/FabricLibrary";
import { library, studioFabrics } from "@/content/fabrics";

export const generateMetadata = () => seoMeta("/clothing/fabrics");
const D = (s: string) => ({ "--d": s }) as React.CSSProperties;

export default function Fabrics() {
  preload("/fabrics/denim-hero-s.webp", { as: "image", fetchPriority: "high", media: "(max-width: 760px)" });
  preload("/fabrics/denim-hero.webp", { as: "image", fetchPriority: "high", media: "(min-width: 761px)" });
  return (
    <>
      <Header />
      <main id="main">
        <section className="about-hero dark fb-hero" aria-labelledby="fb-top">
          <Reveal className="wrap">
            <Trail path="/fabrics" label="Fabrics" />
            <p className="eyebrow rv-i">Fabrics</p>
            <h1 id="fb-top">
              <span className="mask"><span style={D(".1s")}>Clothing fabrics.</span></span>{" "}
              <span className="mask"><span style={D(".25s")}>Start with the</span></span>{" "}
              <span className="mask"><span style={D(".4s")}>cloth.</span></span>
            </h1>
            <p className="lede rv-i" style={D(".6s")}>{library.length} clothing fabrics in cotton, polyester and blends. Look closely, then ask for a swatch.</p>
          </Reveal>
        </section>

        <section id="library" className="fb-sec" aria-labelledby="lib-h">
          <div className="wrap">
            <p className="eyebrow">The fabric library</p>
            <h2 id="lib-h">Every cloth, every weight</h2>
            <FabricLibrary />
          </div>
        </section>

        <section id="studio" className="fb-sec" aria-labelledby="studio-h">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow rv-i">The fabric studio</p>
              <h2 id="studio-h"><span className="mask"><span style={D(".08s")}>Pick a fabric. Look closer.</span></span></h2>
            </Reveal>
            <FabricStudio fabrics={studioFabrics} />
            <p className="fb-foot">Ratings on this page are typical values for each fabric family. Exact figures depend on yarn, knit and finish, so we confirm them with a swatch or sample.</p>
          </div>
        </section>

        <SeoExtras path="/clothing/fabrics" />
      </main>
      <SiteFooter />
    </>
  );
}
