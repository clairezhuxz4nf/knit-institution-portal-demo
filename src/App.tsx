import { HashRouter, NavLink, Navigate, Route, Routes } from "react-router-dom";
import { organization } from "./data/sample";
import { PortalProvider, usePortal } from "./data/store";
import { CampaignsPage } from "./pages/Campaigns";
import { ContributorsPage } from "./pages/Contributors";
import { MapPage } from "./pages/MapPage";
import { OverviewPage } from "./pages/Overview";
import { SettingsPage } from "./pages/Settings";
import { StoriesPage } from "./pages/Stories";

export function App() {
  return (
    <PortalProvider>
      {/* Hash routes, so the built portal works from any static host. */}
      <HashRouter>
        <div className="shell">
          <Sidebar />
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

function Sidebar() {
  const { stories } = usePortal();
  const waiting = stories.filter((s) => s.review === "new").length;
  const initials = organization.shortName.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <nav className="sidebar" aria-label="Portal">
      <div className="brand">
        <span className="logo">knit</span>
        <span className="for">for Organizations</span>
      </div>
      <div className="org-card">
        <div className="org-mark" aria-hidden="true">{initials}</div>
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
        Sample data for demonstration. People and stories are fictional; places are real.
      </div>
    </nav>
  );
}
