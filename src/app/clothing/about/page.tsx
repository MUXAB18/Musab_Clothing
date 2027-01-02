import { preload } from "react-dom";
import Trail, { COMPANY_PAGES } from "@/components/Trail";
import { infoPages } from "@/content/info";
import { seoMeta } from "@/lib/seo/meta";
import SeoExtras from "@/components/seo/SeoExtras";
import { to } from "@/config/businesses";
import Link from "next/link";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import In from "@/components/sites/kit/In";
import { Arrow, hungFor } from "@/components/sites/clothing/parts";
import GarmentImage from "@/components/GarmentImage";
import { clothingGarments } from "@/lib/catalog";
import { lines, factory } from "@/config/site";
import { getFacts } from "@/lib/settings";

export const generateMetadata = () => seoMeta("/clothing/about");

const PRINCIPLES = [
  ["Samples before bulk", "Nothing goes into a bulk run until you have approved a sample in your own fabric."],
  ["One approved standard", "The approved sample is the reference every piece is measured against."],
  ["A person on every request", "Each quote request is read by a person and answered by email."],
];
const FACTORY = [[`Since ${factory.since}`, "making garments"], [`About ${factory.people}`, "people in our factory"], [factory.monthly, "pieces a month, approximately"]];
const HOUSE = [["Machines", factory.machines], ["Quality checks", factory.checks], ["We export to", factory.exports]] as const;

// private label has no category of its own, so its three garments are picked here
const PRIVATE = ["tee", "polo", "sweatshirt"];

export default async function About() {
  preload("/process/about.webp", { as: "image", fetchPriority: "high" });
  const f = await getFacts("clothing");
  // Process and order terms have their own designed pages, so they are not in the text pages list.
  const titles = new Map([["/process", "Production process"], ["/order-terms", "Order terms"], ...infoPages(f).map((p) => [p.path, p.label] as const)]);
  const garments = await clothingGarments();
  const trio = (id: string) => id === "private-label"
    ? PRIVATE.flatMap((gid) => garments.filter((g) => g.id === gid).map((g) => ({ g, color: g.colors?.[0] })))
    : hungFor(id, garments);
  const go = (path: string) => to("clothing", path);
  const vars = (i: number) => ({ "--i": i }) as React.CSSProperties;
  return (
    <>
      <Header />
      <main id="main" className="cs">
        <section className="pr-hero ab-hero dark" aria-labelledby="about-top">
          <div className="wrap">
            <Trail path="/about" label="About us" />
            <h1 id="about-top">Our clothing factory in Sialkot, Pakistan</h1>
            <p>Musab Clothing makes streetwear, uniforms, sportswear and private label garments in our own factory in Sialkot, Pakistan, for brands, teams and businesses.</p>
          </div>
        </section>

        <section className="cs-sec" aria-labelledby="about-h">
          <div className="wrap ab-team">
            <h2 id="about-h">Your production team, not just a factory</h2>
            <div>
              <p>Bring a sketch, a reference garment or a full tech pack, and we take it from sample to shipped cartons.</p>
              <Link href={go("/process")} className="cs-pill">See how an order moves <Arrow /></Link>
            </div>
          </div>
          <In as="ul" className="wrap ab-promises">
            {PRINCIPLES.map(([title, text], i) => <li key={title} style={vars(i)}><h3>{title}</h3><p>{text}</p></li>)}
          </In>
        </section>

        <section className="ab-works" aria-labelledby="works-h">
          <div className="wrap">
            <h2 id="works-h">Our own factory in Sialkot</h2>
            <In as="ul" className="ab-figs">
              {FACTORY.map(([big, text], i) => <li key={text} style={vars(i)}><b>{big}</b><span>{text}</span></li>)}
            </In>
            <dl className="ab-house">
              {HOUSE.map(([title, items]) => <div key={title}><dt>{title}</dt>{items.map((x) => <dd key={x}>{x}</dd>)}</div>)}
            </dl>
          </div>
        </section>

        <section className="ab-make" aria-labelledby="make-h">
          <div className="wrap">
            <h2 id="make-h">What we make</h2>
            <In as="ul">
              {lines.map((l, i) => (
                <li key={l.id} style={vars(i)}>
                  <Link href={go(l.id === "private-label" ? "/private-label" : `/products/category/${l.id}`)}>
                    <span className="ab-trio" aria-hidden="true">
                      {trio(l.id).map(({ g, color }) => <span key={g.id} className="cs-garment"><GarmentImage p={g} view="front" color={color} /></span>)}
                    </span>
                    <span className="ab-label"><b>{l.title}</b><span>{l.items}</span></span>
                    <i aria-hidden="true"><Arrow /></i>
                  </Link>
                </li>
              ))}
            </In>
          </div>
        </section>

        <nav className="wrap seo-links" aria-label="More about the company" style={{ marginTop: 40, marginBottom: 40 }}>
          {COMPANY_PAGES.map((path) => <Link key={path} href={path}>{titles.get(path)}</Link>)}
        </nav>

        <section className="pr-end" aria-labelledby="about-end-h">
          <div className="wrap pr-card dark">
            <h2 id="about-end-h">Ready to start a sample?</h2>
            <ul>
              {[[`${f.moq}`, "pieces minimum per style"], [`${f.sampleDays} days`, "to a first sample"], [`${f.leadWeeks} weeks`, "bulk production after approval"]].map(([big, text]) => <li key={text}><b>{big}</b><span>{text}</span></li>)}
            </ul>
            <div><Link href={go("/quote")} className="cs-pill solid">Request a quote <Arrow /></Link><Link href={go("/contact")} className="cs-pill">Talk to us</Link></div>
            <p className="ab-where">Sialkot, Pakistan. {f.hours} (Pakistan time).</p>
          </div>
        </section>
        <SeoExtras path="/clothing/about" />
      </main>
      <SiteFooter />
    </>
  );
}
