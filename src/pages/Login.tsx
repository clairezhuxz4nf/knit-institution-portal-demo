import { useState, type FormEvent } from "react";
import storytellingPhoto from "../assets/stories/storytelling.webp";
import { OrgLogo } from "../components/OrgLogo";
import { organization } from "../data/sample";

// Sign-in screen for the demo. Nothing is checked or sent anywhere: any email
// and password open the portal. Phase 3 replaces this with Supabase Auth.

const DEMO_EMAIL = organization.staff[0].email;

export function LoginPage({ onSignIn }: { onSignIn: (email: string) => void }) {
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState("knit-demo");
  const [signingIn, setSigningIn] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (signingIn) return;
    setSigningIn(true);
    // A short pause, so the button reads as signing in during a demo.
    window.setTimeout(() => onSignIn(email.trim() || DEMO_EMAIL), 700);
  };

  return (
    <div className="login">
      <section className="login-art" aria-hidden="true">
        <img src={storytellingPhoto} alt="" />
        <div className="login-art-text">
          <div className="brand">
            <span className="logo">knit</span>
            <span className="for">for Organizations</span>
          </div>
          <p>Collect, review and share your community's stories.</p>
        </div>
      </section>

      <section className="login-panel">
        <form className="login-card" onSubmit={submit}>
          <OrgLogo size={64} title={`${organization.name} logo`} />
          <h1>{organization.name}</h1>
          <p className="muted small login-sub">Staff portal · {organization.spaceName}</p>

          <label className="field">
            Email
            <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label className="field">
            Password
            <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>
          <button className="button primary login-submit" type="submit" disabled={signingIn}>
            {signingIn ? "Signing in…" : "Sign in"}
          </button>
          <p className="login-note">Demo sign-in: any email and password work. Nothing is sent anywhere.</p>
        </form>
        <p className="small muted login-foot">Powered by Knit · Sample data for demonstration</p>
      </section>
    </div>
  );
}
