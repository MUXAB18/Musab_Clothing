"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { safeSeoNext, signInSeo, signInSeoWithCode, signOutSeo } from "@/lib/seo/auth";
import { allow, clientIp, errText, log } from "@/lib/log";

export async function seoLogin(_: unknown, form: FormData) {
  const email = String(form.get("email") ?? "");
  const code = form.get("code");
  const step = code === null ? undefined : ("code" as const);
  try {
    const ip = clientIp(await headers());
    // By address and by account, so changing network does not reset the count for one account.
    if (!(await allow(`seo-login:${ip}`, 8, 15)) || (code === null && !(await allow(`seo-login:${email.trim().toLowerCase().slice(0, 160)}`, 12, 15)))) return { step, error: "Too many attempts. Wait 15 minutes and try again." };
    const ok = code === null ? await signInSeo(email, String(form.get("password") ?? "")) : await signInSeoWithCode(String(code));
    if (ok === "code") return { step: "code" as const };
    if (!ok) {
      await log("warn", "seo-auth", `Failed sign-in from ${ip}`);
      return { step, error: step ? "Wrong or expired code." : "Wrong email or password." };
    }
  } catch (e) {
    await log("error", "seo-auth", errText(e));
    return { step, error: errText(e).startsWith("OTP:") ? "Could not email your sign-in code. Try again in a few minutes." : "Cannot sign in right now. Check that the database is running." };
  }
  redirect(safeSeoNext(form.get("next")));
}
export async function seoLogout() { await signOutSeo(); redirect("/seopanel/login"); }
