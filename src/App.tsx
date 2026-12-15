import { useState } from "react";
import { HashRouter, NavLink, Navigate, Route, Routes } from "react-router-dom";
import { OrgLogo } from "./components/OrgLogo";
import { organization } from "./data/sample";
import { PortalProvider, usePortal } from "./data/store";
import { CampaignsPage } from "./pages/Campaigns";
import { LoginPage } from "./pages/Login";
import { ContributorsPage } from "./pages/Contributors";
import { MapPage } from "./pages/MapPage";
import { OverviewPage } from "./pages/Overview";
import { SettingsPage } from "./pages/Settings";
import { StoriesPage } from "./pages/Stories";

// The demo's signed-in staff member, kept for this browser tab only, so a
// new tab starts at the sign-in screen.
const SESSION_KEY = "knit-portal-demo-signed-in";

function readSession(): string | null {
  try {
    return sessionStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function App() {
  const [signedIn, setSignedIn] = useState<string | null>(readSession);
  const signIn = (email: string) => {
    try { sessionStorage.setItem(SESSION_KEY, email); } catch { /* still signs in for this page */ }
    setSignedIn(email);
  };
  const signOut = () => {
    try { sessionStorage.removeItem(SESSION_KEY); } catch { /* nothing saved */ }
    setSignedIn(null);
  };

  if (!signedIn) return <LoginPage onSignIn={signIn} />;

  return (
    <PortalProvider>
      {/* Hash routes, so the built portal works from any static host. */}
      <HashRouter>
        <div className="shell">
          <Sidebar email={signedIn} onSignOut={signOut} />
          <main className="main">
            <Routes>
              <Route path="/" element={<OverviewPage />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/stories" element={<StoriesPage />} />
              <Route path="/campaigns" element={<CampaignsPage />} />
              <Route path="/contributors" element={<ContributorsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </PortalProvider>
  );
}

function Sidebar({ email, onSignOut }: { email: string; onSignOut: () => void }) {
  const { stories } = usePortal();
  const waiting = stories.filter((s) => s.review === "new").length;
  const member = organization.staff.find((m) => m.email === email);
  return (
    <nav className="sidebar" aria-label="Portal">
      <div className="brand">
        <span className="logo">knit</span>
        <span className="for">for Organizations</span>
      </div>
      <div className="org-card">
        <OrgLogo size={36} />
        <div>
          <div className="name">{organization.name}</div>
          <div className="sub">{organization.spaceName}</div>
        </div>
      </div>
      <div className="nav">
        <NavLink to="/" end>Overview</NavLink>
        <NavLink to="/map">Map</NavLink>
        <NavLink to="/stories">
          Stories {waiting > 0 && <span className="count" aria-label={`${waiting} waiting for review`}>{waiting}</span>}
        </NavLink>
        <NavLink to="/campaigns">Campaigns</NavLink>
        <NavLink to="/contributors">Contributors</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </div>
      <div className="sidebar-foot">
        <div className="signed-in">
          <div className="who-block">
            <div className="who">{member?.name ?? "Staff"}{member && <span className="role"> · {member.role}</span>}</div>
            <div className="email" title={email}>{email}</div>
          </div>
          <button onClick={onSignOut}>Sign out</button>
        </div>
        Sample data for demonstration. People and stories are fictional; places are real.
      </div>
    </nav>
  );
}
