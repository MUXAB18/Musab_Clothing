import Link from "next/link";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import GarmentImage from "@/components/GarmentImage";
import SeoExtras from "@/components/seo/SeoExtras";
import Trail from "@/components/Trail";
import In from "@/components/sites/kit/In";
import { Arrow } from "@/components/sites/clothing/parts";
import { productPath, to } from "@/config/businesses";
import { infoPages } from "@/content/info";
import { clothingGarments } from "@/lib/catalog";
import { getFacts } from "@/lib/settings";
import "./market.css";

// what a range usually starts with; anything the shop no longer has is skipped
const RANGE = ["tee", "hoodie", "sweatshirt", "polo", "denim", "jersey", "track", "scrubs"];
const vars = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** What differs between the pages for buyers in one market; the questions and answers are in content/info. */
export type Market = { path: string; flag: React.ReactNode; destination: string; place: string; brands: string; buyers: string; order: string; company: string; sizes: string };

export default async function MarketView({ market }: { market: Market }) {
  preload("/process/about.webp", { as: "image", fetchPriority: "high" });
  const f = await getFacts("clothing");
  // the wording stays with the other pages in content/info, so there is one place to edit it
  const page = infoPages(f).find((p) => p.path === market.path) ?? notFound();
  const garments = await clothingGarments();
  const range = RANGE.flatMap((id) => garments.filter((g) => g.id === id));
  const labels = page.sections.find((s) => s.h === "What should my labels say?");
  const questions = page.sections.filter((s) => s !== labels);
  const go = (path: string) => to("clothing", path);
  const quote = go(page.quote ?? "/quote");
  const steps = [
    ["Send your brief", `A tech pack, a sketch or a reference garment, with your ${market.sizes}.`],
    [`Sample in about ${f.sampleDays} days`, "Counted from the day the tech pack is approved."],
    ["You approve it", "Check fit, fabric, decoration and labels on the real piece."],
    [`Bulk in about ${f.leadWeeks} weeks`, "Cut, sewn, checked and packed to your carton specification."],
    [`Shipped to ${market.destination}`, "Terms and cost are the ones agreed in your quote. Transit time is extra."],
  ];
  return (
    <>
      <Header />
      <main id="main" className="cs">
        <section className="pr-hero ab-hero mk-hero dark" aria-labelledby="mk-top">
          <div className="wrap">
            <Trail path={page.path} label={page.label} />
            {market.flag}
            <h1 id="mk-top">{page.heading}</h1>
            <p>{page.answer}</p>
            <div className="mk-actions">
              <Link href={quote} className="cs-pill solid">Request a quote <Arrow /></Link>
              <a href="#mk-route" className="cs-pill">How an order reaches you</a>
            </div>
          </div>
        </section>

        <section className="cs-sec" aria-labelledby="mk-label-h">
          <div className="wrap mk-label">
            <div>
              <h2 id="mk-label-h">Your name on the label, not ours</h2>
              <p>{labels?.p}</p>
              <Link href={go("/private-label")} className="cs-pill">About private label <Arrow /></Link>
            </div>
            <figure>
              <div className="mk-swatch">
                <div className="mk-tag">
                  <strong>Your brand</strong>
                  <span className="mk-size">M</span>
                  <span>100% cotton</span>
                  <span>Made in Pakistan</span>
                  <svg className="mk-care" viewBox="0 0 152 32" role="img" aria-label="Care symbols: machine wash, do not bleach, iron low, do not dry clean">
                    <path d="M3 9l4 18h18l4-18M3 11q3.5 3 6.5 0t6.5 0 6.5 0 6.5 0" />
                    <circle cx="16" cy="20" r="1.6" />
                    <path d="M56 5l14 23H42zM45 9l22 18M67 9L45 27" />
                    <path d="M80 26h28v-5q-1-9-12-9H85M84 21q2-6 12-6" />
                    <circle cx="94" cy="21" r="1.6" />
                    <circle cx="135" cy="17" r="12" />
                    <path d="M124 6l22 22M146 6l-22 22" />
                  </svg>
                  <small>{market.company}</small>
                </div>
              </div>
              <figcaption>An example layout. Your fibre content and label text will differ.</figcaption>
            </figure>
          </div>
        </section>

        <section className="mk-route dark" id="mk-route" aria-labelledby="mk-route-h">
          <div className="wrap">
            <h2 id="mk-route-h">From your desk to cartons at your door</h2>
            <In as="ol">
              {steps.map(([title, text], i) => <li key={title} style={vars(i)}><h3>{title}</h3><p>{text}</p></li>)}
            </In>
            <p className="mk-ends"><span>Sialkot, Pakistan</span><span>{market.place}</span></p>
          </div>
        </section>

        {range.length > 0 && (
          <section className="cs-sec" aria-labelledby="mk-range-h">
            <div className="wrap">
              <h2 id="mk-range-h">What we make for {market.brands}</h2>
              <ul className="mk-range">
                {range.map((g) => (
                  <li key={g.id}>
                    <Link href={go(productPath(g.id))}>
                      <span className="cs-garment" aria-hidden="true"><GarmentImage p={g} view="front" color={g.colors?.[0]} /></span>
                      <b>{g.name}</b>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={go("/products")} className="cs-pill">See all products <Arrow /></Link>
            </div>
          </section>
        )}

        <section className="mk-faq" aria-labelledby="mk-faq-h">
          <div className="wrap">
            <h2 id="mk-faq-h">Questions {market.buyers} ask</h2>
            <div>
              {questions.map((s, i) => (
                <details key={s.h} open={i === 0}>
                  <summary><h3>{s.h}</h3></summary>
                  <p>{s.p}</p>
                  {s.link && <p><Link href={s.link.href.startsWith("/") ? go(s.link.href) : s.link.href}>{s.link.label}</Link></p>}
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="pr-end" aria-labelledby="mk-end-h">
          <div className="wrap pr-card dark">
            <h2 id="mk-end-h">Start your {market.order} with a sample</h2>
            <ul>
              {[[`${f.moq}`, "pieces minimum per style"], [`${f.sampleDays} days`, "to a first sample"], [`${f.leadWeeks} weeks`, "bulk production after approval"]].map(([big, text]) => <li key={text}><b>{big}</b><span>{text}</span></li>)}
            </ul>
            <div><Link href={quote} className="cs-pill solid">Request a quote <Arrow /></Link><Link href={go("/contact")} className="cs-pill">Talk to us</Link></div>
          </div>
        </section>
        <SeoExtras path={`/clothing${market.path}`} />
      </main>
      <SiteFooter />
    </>
  );
}
