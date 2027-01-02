"use client";
import { useEffect, useState } from "react";
import { businesses, type Slug } from "@/config/businesses";
import { track, UTM_KEY } from "@/components/Tracking";
import { styles } from "@/content/styles";
import { COUNTRIES } from "@/lib/countries";

type Errs = Record<string, string[] | undefined>;

export default function QuoteForm({ business, email, minOrder, sampleDays, initialDetails = "", children }: { business: Slug; email: string; minOrder: number; sampleDays: number; initialDetails?: string; children?: React.ReactNode }) {
  // A product page passes "Product: <name>. ", a style link passes the style name.
  const { categories, products } = businesses[business];
  const asked = initialDetails.replace(/^Product: |\.\s*$/g, "");
  const match = products.find((p) => p.name === asked || styles[p.id]?.some((x) => x.name === asked));
  // The form's "category" field holds the chosen style; the garment sits beside it and both are sent together.
  const EMPTY = { name: "", email: "", phone: "", country: "", quantity: "", category: match && match.name !== asked ? asked : "", details: "", fax: "" };
  const [garment, setGarment] = useState(match?.id ?? "");
  const picked = products.find((p) => p.id === garment);
  const choices = styles[garment]?.map((x) => x.name) ?? [];
  const [v, setV] = useState(EMPTY);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "bad">("idle");
  const [msg, setMsg] = useState("");
  const [errs, setErrs] = useState<Errs>({});
  const field = (k: keyof typeof EMPTY) => ({
    name: k, value: v[k], "aria-invalid": !!errs[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setV({ ...v, [k]: e.target.value }); if (errs[k]) setErrs({ ...errs, [k]: undefined }); },
  });
  // "Ask for a swatch" on the fabrics page arrives as ?fabric=<name>; it is only shown back in the subject box.
  useEffect(() => {
    const query = new URLSearchParams(location.search), fabric = query.get("fabric"), country = query.get("country");
    if (fabric) setV((x) => ({ ...x, details: `Swatch request: ${fabric.slice(0, 80)}` }));
    // A market page arrives as ?country=<name>; only a name from the list is accepted.
    if (country && COUNTRIES.includes(country)) setV((x) => ({ ...x, country }));
  }, []);
  const E = ({ k }: { k: string }) => (errs[k]?.[0] ? <span className="err" role="alert">{errs[k]![0]}</span> : null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending"); setErrs({}); setMsg("");
    try {
      let touch: { utm?: object; referrer?: string } = {};
      try { touch = JSON.parse(sessionStorage.getItem(UTM_KEY) || "{}"); } catch { /* storage blocked */ }
      const product = [picked?.name, v.category].filter(Boolean).join(": ");
      const payload = { ...v, category: product, business, utm: JSON.stringify(touch.utm ?? {}), referrer: (touch.referrer ?? "").slice(0, 500) };
      const res = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json();
      if (res.ok && json.ok) { track("quote_submit", { business, product_type: product, quantity: Number(v.quantity) }); setState("ok"); }
      else { setState("bad"); setErrs(json.fields ?? {}); setMsg(json.error ?? "Something went wrong."); }
    } catch { setState("bad"); setMsg("Network error. Try again or email us directly."); }
  }

  return (
    <div className="qwrap">
      <div className="qleft">
        {children}
        <p className="qalt">Prefer email? <a href={`mailto:${email}`}>{email}</a></p>
      </div>
      <form className="qcard" onSubmit={submit}>
        {state === "ok" ? (
          <div className="qdone">
            <h3>Request received</h3>
            <p role="status">We will reply with a price by email or WhatsApp.</p>
            <button type="button" className="qghost" onClick={() => { setV({ ...EMPTY, category: "" }); setGarment(""); setState("idle"); }}>Send another request</button>
          </div>
        ) : (
          <>
            <div className="qfields">
              <label>Your name<input {...field("name")} required minLength={2} maxLength={100} autoComplete="name" /><E k="name" /></label>
              <label>Email<input {...field("email")} required type="email" autoComplete="email" /><E k="email" /></label>
              <label>Phone or WhatsApp number<input {...field("phone")} required type="tel" autoComplete="tel" placeholder="+44 7700 900000" /><E k="phone" /></label>
              <label>Required pieces<input {...field("quantity")} required type="number" min={1} inputMode="numeric" placeholder={String(minOrder)} /><E k="quantity" /></label>
              <label>Category<select required value={garment} onChange={(e) => { setGarment(e.target.value); setV({ ...v, category: "" }); }}>
                <option value="">Choose one</option>
                {categories.map((c) => (
                  <optgroup key={c.id} label={c.label}>
                    {products.filter((p) => p.category === c.id).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </optgroup>
                ))}
              </select></label>
              <label>Sub category<select {...field("category")} required={choices.length > 0} disabled={!garment}>
                <option value="">{garment ? "Choose one" : "Pick a category first"}</option>
                {choices.map((n) => <option key={n} value={n}>{n}</option>)}
                {garment && <option value="Something else">Something else</option>}
              </select><E k="category" /></label>
              <label className="qwide">Country<select {...field("country")} required autoComplete="country-name">
                <option value="">Choose your country</option>
                {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
              </select><E k="country" /></label>
              <label className="qwide">Subject<textarea {...field("details")} rows={3} maxLength={4000} placeholder="Colours, fabric, logo, delivery date" /><E k="details" /></label>
            </div>
            <div className="hp" aria-hidden="true"><label>Fax<input {...field("fax")} tabIndex={-1} autoComplete="off" /></label></div>
            <p className="qhint">Minimum {minOrder} pieces per style. First sample in about {sampleDays} days.</p>
            {state === "bad" && <p className="form-msg bad" role="alert">{msg}</p>}
            <div className="qnav">
              <span />
              <button className="btn btn-primary qgo" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send request"}</button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
