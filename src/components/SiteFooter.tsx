import { to } from "@/config/businesses";
import Link from "next/link";
import { getFacts } from "@/lib/settings";
import { getLayouts } from "@/lib/seo/store";
import { defaultFooter } from "@/lib/seo/layout";
import FooterExtras from "@/components/seo/FooterExtras";

export default async function SiteFooter() {
  const facts = await getFacts("clothing");
  const wa = facts.whatsapp.replace(/\D/g, "");
  const f = (await getLayouts()).clothing?.footer ?? defaultFooter("clothing");
  const email = f.email || facts.email;
  // A column with only a link or two shares its place with the next one, so no column stands nearly empty.
  const groups: (typeof f.columns)[] = [];
  for (const c of f.columns) {
    const last = groups[groups.length - 1];
    if (last?.length === 1 && last[0].links.length <= 2) last.push(c);
    else groups.push([c]);
  }
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="f-brand">{/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.logo} alt="Musab Clothing" width={156} height={90} loading="lazy" />
            <p>{f.tagline}</p>
          </div>
          {groups.map((g) => (
            <div className="f-col" key={g[0].title}>
              {g.map((c) => (
                <nav key={c.title} aria-label={c.title}>
                  <h3>{c.title}</h3>
                  <ul>{c.links.map((l, i) => <li key={i}><Link className="f-link" href={l.href}>{l.label}</Link></li>)}</ul>
                </nav>
              ))}
            </div>
          ))}
          <div className="f-tag">
            <h3>Contact</h3>
            <ul>
              <li><a className="f-link f-mail" href={`mailto:${email}`}>{email.split("@")[0]}<wbr />@{email.split("@")[1]}</a></li>
              {wa && <li><a className="f-link" href={`https://wa.me/${wa}`} rel="noopener">WhatsApp {facts.whatsapp}</a></li>}
              <li>Sialkot, Pakistan</li>
              <li>{facts.hours}</li>
            </ul>
          </div>
        </div>
        <FooterExtras f={f} />
        <div className="footer-base">
          <p>{f.copyright.replace("{year}", String(new Date().getFullYear()))}</p>
          {f.legal.length > 0 && <p className="footer-legal">{f.legal.map((l, i) => <a key={i} className="f-link" href={l.href}>{l.label}</a>)}</p>}
          <a className="f-link" href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
