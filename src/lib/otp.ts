// Emailed sign-in code for /admin and /seopanel. It has its own Resend key, apart from customer email.
import { randomInt } from "node:crypto";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db, users } from "@/db";
import { safeEqual, sign } from "./crypto";
import { adminNotice } from "./email-html";
import { allow } from "./log";

const MINUTES = 10;
export type Scope = "admin" | "seo";
const cookieName = (scope: Scope) => `mci_otp_${scope}`;

/** Off until both settings exist, so a server without them still signs in with the password alone. */
export const otpOn = () => !!(process.env.OTP_RESEND_API_KEY && process.env.OTP_EMAIL);

/** The code is inside the signature only, so the cookie cannot be read back into a code. */
export const challenge = (scope: Scope, id: number, hash: string, exp: number, code: string) =>
  `${id}.${exp}.${sign(`otp:${scope}:${id}:${exp}:${hash}:${code}`)}`;

export async function sendOtp(scope: Scope, u: { id: number; passwordHash: string }) {
  if (!(await allow(`otp-send:${u.id}`, 5, 15))) throw new Error("OTP: too many codes requested");
  const code = String(randomInt(1_000_000)).padStart(6, "0");
  const panel = scope === "seo" ? "SEO panel" : "admin panel";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OTP_RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      // Resend's shared sender reaches only the Resend account's own address. Set OTP_FROM once a domain is verified there.
      from: process.env.OTP_FROM || "Musab Clothing <onboarding@resend.dev>",
      to: [process.env.OTP_EMAIL],
      subject: `${code} is your ${panel} sign-in code`,
      text: `Your Musab Clothing ${panel} sign-in code is ${code}.\nIt works for ${MINUTES} minutes. If you did not try to sign in, change your password.`,
      html: adminNotice(`Your ${panel} sign-in code`, `It works for ${MINUTES} minutes. If you did not try to sign in, change your password.`, code),
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`OTP: Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
  (await cookies()).set(cookieName(scope), challenge(scope, u.id, u.passwordHash, Date.now() + MINUTES * 60_000, code),
    { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" && process.env.INSECURE_COOKIES !== "1", path: "/", maxAge: MINUTES * 60 });
}

/** The user the code belongs to, or null. Five tries per account in 15 minutes. */
export async function checkOtp(scope: Scope, code: string) {
  const jar = await cookies();
  const value = jar.get(cookieName(scope))?.value ?? "";
  const [id, exp] = value.split(".");
  if (!exp || Number(exp) < Date.now() || !(await allow(`otp-try:${Number(id) || 0}`, 5, 15))) return null;
  const [u] = await db.select().from(users).where(eq(users.id, Number(id) || 0));
  if (!u || !safeEqual(value, challenge(scope, u.id, u.passwordHash, Number(exp), code.trim()))) return null;
  jar.delete(cookieName(scope));
  return u;
}
