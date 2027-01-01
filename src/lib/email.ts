import nodemailer from "nodemailer";

export type Mail = { to: string; subject: string; text: string; headers?: Record<string, string>; idempotencyKey?: string };

const useSmtp = () => !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD);

/** "send" needs the SMTP_* mailbox settings, or RESEND_API_KEY and FROM_EMAIL. Otherwise messages are only recorded ("log"). */
export const emailMode = (): "send" | "log" =>
  process.env.EMAIL_MODE !== "log" && (useSmtp() || (process.env.RESEND_API_KEY && process.env.FROM_EMAIL)) ? "send" : "log";

export async function sendEmail(m: Mail): Promise<"sent" | "logged"> {
  if (emailMode() === "log") { console.log(`[email not sent: not configured] to=${m.to} subject=${m.subject}`); return "logged"; }
  if (useSmtp()) {
    const port = Number(process.env.SMTP_PORT) || 465;
    // shortcut: SMTP has no idempotency key, so a retried job can send twice; use Resend if that matters.
    await nodemailer.createTransport({
      host: process.env.SMTP_HOST, port, secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }, connectionTimeout: 15000, socketTimeout: 15000,
    }).sendMail({ from: process.env.SMTP_FROM || process.env.SMTP_USER, to: m.to, subject: m.subject, text: m.text, headers: m.headers, replyTo: process.env.REPLY_TO_EMAIL || undefined });
    return "sent";
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json", ...(m.idempotencyKey ? { "Idempotency-Key": m.idempotencyKey } : {}) },
    body: JSON.stringify({ from: process.env.FROM_EMAIL, to: [m.to], subject: m.subject, text: m.text, headers: m.headers, reply_to: process.env.REPLY_TO_EMAIL || undefined }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return "sent";
}
