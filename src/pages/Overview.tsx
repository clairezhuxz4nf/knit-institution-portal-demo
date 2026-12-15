import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Bars, HBars, QR, ReviewBadge, ThemeTag } from "../components/Bits";
import { Page } from "../components/Page";
import { StoryDrawer } from "../components/StoryDrawer";
import { THEMES, THEME_COLORS, campaignStatus, formatCode, hours, joinLink, shortDate } from "../data/format";
import { usePortal } from "../data/store";
import type { Story } from "../data/types";

export function OverviewPage() {
  const { stories, campaigns, place, contributor } = usePortal();
  const [open, setOpen] = useState<Story | null>(null);

  const visible = stories.filter((s) => s.review !== "hidden");
  const contributorCount = new Set(stories.map((s) => s.contributorId)).size;
  const seconds = stories.reduce((sum, s) => sum + s.durationSeconds, 0);
  const waiting = stories.filter((s) => s.review === "new");

  const byMonth = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 9 }, (_, i) => {
      const date = new Date(now.getFullYear(), now.getMonth() - 8 + i, 1);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      return {
        label: date.toLocaleDateString("en-US", { month: "short" }),
        value: stories.filter((s) => s.recordedAt.startsWith(key)).length,
      };
    });
  }, [stories]);

  const themes = THEMES.map((theme) => ({
    label: theme,
    value: visible.filter((s) => s.themes.includes(theme)).length,
    color: THEME_COLORS[theme],
  })).sort((a, b) => b.value - a.value);

  const placeCounts = Object.entries(
    visible.reduce<Record<string, number>>((acc, s) => ({ ...acc, [s.placeId]: (acc[s.placeId] ?? 0) + 1 }), {}),
  ).map(([id, value]) => ({ label: place(id).name, value, color: "var(--teal)" }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  const languages = Object.entries(
    stories.reduce<Record<string, number>>((acc, s) => ({ ...acc, [s.language]: (acc[s.language] ?? 0) + 1 }), {}),
  ).map(([label, value]) => ({ label, value, color: "var(--sage)" })).sort((a, b) => b.value - a.value);

  const active = campaigns.find((c) => campaignStatus(c) === "Active");
  const activeCount = active ? stories.filter((s) => s.campaignId === active.id).length : 0;
  const featured = stories.filter((s) => s.review === "featured");

  return (
    <Page title="Overview" subtitle="How your community's stories are coming in.">
      <div className="grid kpis">
        <Kpi label="Stories" value={stories.length} detail={`${visible.length} visible in the space`} />
        <Kpi label="Contributors" value={contributorCount} detail="Elders, families and volunteers" />
        <Kpi label="Hours recorded" value={hours(seconds)} detail={`${languages.length} languages`} />
        <Kpi label="Waiting for review" value={waiting.length} detail={waiting.length ? "Open Stories to review" : "All caught up"} />
      </div>

      <div className="grid two">
        <section className="card">
          <h2>Stories recorded <span className="hint">by month</span></h2>
          <Bars data={byMonth} />
        </section>
        {active && (
          <section className="card">
            <h2>Active campaign</h2>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: 19, fontWeight: 700, lineHeight: 1.25 }}>{active.title}</div>
                <div className="muted small">{active.titleZh} · until {shortDate(active.endsAt)}</div>
                <div style={{ marginTop: 12 }} className="muted small">Join code</div>
                <div className="code" style={{ fontSize: 22 }}>{formatCode(active.joinCode)}</div>
                <div className="progress" style={{ marginTop: 12 }}>
                  <div style={{ width: `${Math.min(100, (activeCount / active.goal) * 100)}%` }} />
                </div>
                <div className="small muted" style={{ marginTop: 4 }}>{activeCount} of {active.goal} stories</div>
              </div>
              <QR value={joinLink(active.joinCode)} className="qr" />
            </div>
            <Link to="/campaigns" className="button small" style={{ marginTop: 12 }}>Manage campaigns</Link>
          </section>
        )}
      </div>

      <div className="grid three">
        <section className="card"><h2>Themes</h2><HBars data={themes} /></section>
        <section className="card"><h2>Top places</h2><HBars data={placeCounts} /><Link to="/map" className="small">Open the map →</Link></section>
        <section className="card"><h2>Languages</h2><HBars data={languages} /></section>
      </div>

      <div className="grid halves">
        <section className="card">
          <h2>Waiting for review <span className="hint">{waiting.length}</span></h2>
          {waiting.length === 0 && <p className="muted">Nothing waiting. New contributions will appear here.</p>}
          {waiting.slice(0, 6).map((story) => (
            <StoryRow key={story.id} story={story} onOpen={setOpen} placeName={place(story.placeId).name} teller={contributor(story.contributorId).name} />
          ))}
        </section>
        <section className="card">
          <h2>Featured stories <span className="hint">lead the public page and QR codes</span></h2>
          {featured.length === 0 && <p className="muted">Feature a story from its page to show it here.</p>}
          {featured.map((story) => (
            <StoryRow key={story.id} story={story} onOpen={setOpen} placeName={place(story.placeId).name} teller={contributor(story.contributorId).name} />
          ))}
        </section>
      </div>

      {open && <StoryDrawer story={stories.find((s) => s.id === open.id) ?? open} onClose={() => setOpen(null)} />}
    </Page>
  );
}

function Kpi({ label, value, detail }: { label: string; value: number | string; detail: string }) {
  return (
    <section className="card kpi">
      <div className="label">{label}</div>
      <div className="value">{value}</div>
      <div className="detail">{detail}</div>
    </section>
  );
}

export function StoryRow({ story, onOpen, placeName, teller }: {
  story: Story;
  onOpen: (story: Story) => void;
  placeName: string;
  teller: string;
}) {
  return (
    <button className="story-row" onClick={() => onOpen(story)}>
      <img className="thumb" src={story.photo} alt="" />
      <span className="title">{story.title}</span>
      <ReviewBadge review={story.review} />
      <span className="meta">
        <span>{teller}</span>·<span>{placeName}</span>·<span>{story.era}</span>
        {story.themes.slice(0, 2).map((t) => <ThemeTag key={t} theme={t} />)}
      </span>
    </button>
  );
}
