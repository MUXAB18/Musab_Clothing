// The HTML version of every email, shared with the admin preview (so no server-only imports here).
import { site } from "@/config/site";

// Mail apps need tables and inline styles, and they load images only from a public address.
const SITE_URL = "https://musabclothing.com";
const COMPANY = "Musab Clothing Industries";
const phone = site.whatsapp.replace(/\D/g, "");

/** The plain-text twin of the signature block below. */
export const SIGNATURE = `--\n${COMPANY}\nCustom clothing manufacturer and exporter, Sialkot, Pakistan\nEmail: ${site.email}\nWhatsApp: ${site.whatsapp}\nWeb: ${SITE_URL}`;

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// the colours are the website's own (globals.css): linen page, navy header, amber accent
function frame(rows: string, footer: string) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>${COMPANY}</title></head>
<body style="margin:0;padding:0;background:#efe8da">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#efe8da" style="background:#efe8da"><tr><td align="center" style="padding:20px 8px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#f7f2e8;border:1px solid #e6dcc9;border-radius:8px;overflow:hidden;font-family:'Josefin Sans',Arial,Helvetica,sans-serif">
<tr><td align="center" bgcolor="#0a1b36" style="background:#0a1b36;background-image:linear-gradient(#0a1b36,#0a1b36);padding:30px 24px 26px;border-bottom:4px solid #e0951d;color:#f3ede0;font-size:20px;font-weight:bold">
<a href="${SITE_URL}"><img src="${SITE_URL}/logo-musab-clothing-light.png" width="160" alt="${COMPANY}" style="display:block;border:0;color:#f3ede0"></a>
</td></tr>
${rows}<tr><td align="center" bgcolor="#0a1b36" style="background:#0a1b36;padding:16px 24px;color:#a9b6cb;font-size:12px;letter-spacing:.04em">${footer}</td></tr>
</table></td></tr></table></body></html>`;
}

export function emailHtml(text: string) {
  const body = escape(text.trim())
    .replace(/https?:\/\/[^\s<]+[^\s<.,)]/g, (url) => `<a href="${url}" style="color:#0a1b36">${url}</a>`)
    .split(/\n{2,}/)
    .map((p) => `<p style="margin:0 0 16px">${p.replace(/\n/g, "<br>")}</p>`)
    .join("");
  const link = "color:#0a1b36;text-decoration:none;font-weight:bold";
  return frame(`<tr><td style="padding:34px 24px 10px;color:#0a1b36;font-size:16px;line-height:1.65;overflow-wrap:anywhere">${body}</td></tr>
<tr><td style="padding:6px 24px 30px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:2px solid #e0951d"><tr><td style="padding-top:16px;color:#4b586e;font-size:13px;line-height:1.7">
<span style="color:#0a1b36;font-size:17px;font-weight:bold">${COMPANY}</span><br>
<span style="color:#8f5206">Custom clothing manufacturer and exporter</span><br>
Sialkot, Pakistan<br>
Email: <a href="mailto:${site.email}" style="${link}">${site.email}</a><br>
WhatsApp: <a href="https://wa.me/${phone}" style="${link}">${site.whatsapp}</a><br>
Web: <a href="${SITE_URL}" style="${link}">musabclothing.com</a>
</td></tr></table>
</td></tr>
`, "Streetwear &middot; Uniforms &middot; Sportswear &middot; Private label");
}

export type Enquiry = { name?: string | null; email?: string | null; phone?: string | null; country?: string | null; product?: string | null; quantity?: number | null; message?: string | null };

/** The alert to the business inbox about a new quote request. Everything from the buyer is escaped. */
export function ownerAlert(l: Enquiry) {
  // the quote form's own labels, in its order
  const [category, ...style] = (l.product || "").split(": ");
  const rows = ([["Your name", l.name], ["Email", l.email], ["Phone or WhatsApp number", l.phone], ["Required pieces", l.quantity], ["Category", category], ["Sub category", style.join(": ")], ["Country", l.country]] as const)
    .map(([k, v]) => [k, String(v ?? "") || "-"] as const);
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), `Subject: ${l.message || "-"}`].join("\n");
  // full-width buttons, easy to tap on a phone
  const button = (href: string, label: string, bg: string, color: string) =>
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px"><tr><td align="center" bgcolor="${bg}" style="background:${bg};border-radius:8px"><a href="${escape(href)}" style="display:block;padding:17px 20px;color:${color};font-size:17px;font-weight:bold;text-decoration:none">${label}</a></td></tr></table>`;
  // wa.me needs the country code, so a local number gets no button
  const wa = /^\s*(\+|00)/.test(l.phone || "") ? l.phone!.replace(/\D/g, "").replace(/^00/, "") : "";
  const mailto = `mailto:${encodeURIComponent(l.email || "").replace("%40", "@")}`;
  const tap = (href: string, v: string) => `<a href="${escape(href)}" style="color:#0a1b36;text-decoration:underline">${escape(v)}</a>`;
  const html = frame(`<tr><td style="padding:30px 24px 6px;color:#0a1b36">
<span style="color:#8f5206;font-size:12px;font-weight:bold;letter-spacing:.08em">NEW QUOTE REQUEST</span><br>
<span style="font-size:24px;font-weight:bold;line-height:1.35;overflow-wrap:anywhere">${escape(l.name || "A buyer")}</span><br>
<span style="color:#4b586e;font-size:15px">${escape([l.product, l.quantity ? `${l.quantity} pieces` : "", l.country].filter(Boolean).join(" · "))}</span>
</td></tr>
<tr><td style="padding:14px 24px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:2px solid #e0951d;font-size:15px;line-height:1.5">${rows.map(([k, v]) =>
    `<tr><td style="padding:11px 0;border-bottom:1px solid #e6dcc9;overflow-wrap:anywhere;word-break:break-word"><div style="color:#4b586e;font-size:13px">${k}</div><div style="color:#0a1b36;font-size:16px;font-weight:bold">${
      k === "Email" && l.email ? tap(mailto, v) : k === "Phone or WhatsApp number" && l.phone ? tap(wa ? `https://wa.me/${wa}` : `tel:${l.phone.replace(/[^+\d]/g, "")}`, v) : escape(v)}</div></td></tr>`).join("")}</table>
</td></tr>${l.message ? `
<tr><td style="padding:4px 24px 14px"><div style="padding-bottom:6px;color:#4b586e;font-size:14px">Subject</div><div style="padding:16px 18px;background:#efe8da;border-left:4px solid #e0951d;color:#0a1b36;font-size:15px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere">${escape(l.message)}</div></td></tr>` : ""}
<tr><td style="padding:10px 24px 14px">${wa ? button(`https://wa.me/${wa}`, "Message on WhatsApp", "#0f7a4d", "#ffffff") : ""}${l.email ? button(mailto, "Reply by email", "#e0951d", "#0a1b36") : ""}</td></tr>
`, `${COMPANY} &middot; Admin alert from musabclothing.com`);
  return { text, html };
}

/** Any other email to the business itself (sign-in code, weekly report, warnings), in the alert's design. */
export function adminNotice(title: string, text: string, code?: string) {
  const body = escape(text.trim()).replace(/https?:\/\/[^\s<]+[^\s<.,)]/g, (url) => `<a href="${url}" style="color:#0a1b36;font-weight:bold">${url}</a>`);
  return frame(`<tr><td style="padding:30px 24px 28px;color:#0a1b36">
<div style="font-size:24px;font-weight:bold;line-height:1.35;padding-bottom:14px;border-bottom:2px solid #e0951d">${escape(title)}</div>${code ? `
<div style="margin:20px 0 4px;padding:18px;background:#efe8da;border-radius:8px;text-align:center;font-size:34px;font-weight:bold;letter-spacing:.3em">${escape(code)}</div>` : ""}
<div style="padding-top:16px;font-size:15px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere">${body}</div>
</td></tr>
`, `${COMPANY} &middot; Admin message from musabclothing.com`);
}
