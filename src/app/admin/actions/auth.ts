"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { safeNext, signIn, signInWithCode, signOut } from "@/lib/auth";
import { allow, clientIp, errText, log } from "@/lib/log";

export async function login(_: unknown, form: FormData) {
  const email = String(form.get("email") ?? "");
  const code = form.get("code");
  const step = code === null ? undefined : ("code" as const);
  try {
    const ip = clientIp(await headers());
    if (!(await allow(`login:${ip}`, 10, 15))) return { step, error: "Too many attempts. Wait 15 minutes and try again." };
    const ok = code === null ? await signIn(email, String(form.get("password") ?? "")) : await signInWithCode(String(code));
    if (ok === "code") return { step: "code" as const };
    if (!ok) {
      await log("warn", "auth", `Failed sign-in from ${ip}`);
      return { step, error: step ? "Wrong or expired code." : "Wrong email or password." };
    }
  } catch (e) {
    await log("error", "auth", errText(e));
    return { step, error: errText(e).startsWith("OTP:") ? "Could not email your sign-in code. Try again in a few minutes." : "Cannot sign in right now. Check that the database is running." };
  }
  redirect(safeNext(form.get("next")));
}
export async function logout() { await signOut(); redirect("/admin/login"); }
