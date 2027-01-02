"use client";
import { Fragment, useActionState, useState } from "react";

type Action = (state: unknown, form: FormData) => Promise<{ error?: string; step?: "code" } | undefined>;

const Eye = ({ off }: { off: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="2.8" />{off && <path d="M4 20 20 4" />}
  </svg>
);

export default function SignInForm({ next, signIn, logo = { src: "/logo-musab-clothing-dark.png", alt: "Musab Clothing" } }: { next: string; signIn: Action; logo?: { src: string; alt: string } }) {
  const [state, action, pending] = useActionState(signIn, null);
  // Kept in state so a wrong password does not empty the email box.
  const [email, setEmail] = useState("");
  const [show, setShow] = useState(false);
  const [caps, setCaps] = useState(false);
  const capsCheck = (e: React.KeyboardEvent) => setCaps(e.getModifierState("CapsLock"));

  return (
    <main id="main" className="gate-side">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="gate-logo" src={logo.src} alt={logo.alt} width={158} height={91} />
      <div className="gate-card">
        <h1>Sign in</h1>
        <p className="gate-lede">{state?.step === "code" ? "We emailed you a 6-digit code. It works for 10 minutes." : "Welcome back! Please enter your details."}</p>
        <form action={action}>
          <input type="hidden" name="next" value={next} />
          {state?.step === "code" ? (
            <Fragment key="code">
              <label htmlFor="gate-code">Code</label>
              <input id="gate-code" name="code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required autoFocus autoComplete="one-time-code" placeholder="6-digit code" />
            </Fragment>
          ) : (<Fragment key="password">
            <label htmlFor="gate-email">Email</label>
            <input id="gate-email" name="email" type="email" required autoFocus autoComplete="username" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <label htmlFor="gate-password">Password</label>
            <div className="gate-secret">
              <input id="gate-password" name="password" type={show ? "text" : "password"} required autoComplete="current-password" placeholder="Enter your password" onKeyDown={capsCheck} onKeyUp={capsCheck} onBlur={() => setCaps(false)} />
              <button type="button" onClick={() => setShow((s) => !s)} aria-label="Show password" aria-pressed={show}><Eye off={!show} /></button>
            </div>
            {caps && <p className="gate-hint" role="status">Caps Lock is on.</p>}
          </Fragment>)}
          {state?.error && !pending && <p className="gate-error" role="alert">{state.error}</p>}
          <button className="gate-go" disabled={pending}><span role="status">{pending ? "Checking…" : state?.step === "code" ? "Confirm code" : "Sign in"}</span></button>
        </form>
        <p className="gate-foot">{state?.step === "code" && <a href="">Start again</a>}<a href="/">Back to the website</a></p>
      </div>
    </main>
  );
}
