import { useMemo, useState } from "react";
import { ReviewBadge, ThemeTag, downloadCSV } from "../components/Bits";
import { Page } from "../components/Page";
import { StoryDrawer } from "../components/StoryDrawer";
import { REVIEW_LABELS, SHARING_LABELS, THEMES, duration, shortDate } from "../data/format";
import { usePortal } from "../data/store";
import type { Era, Language, ReviewStatus, Sharing, Story, Theme } from "../data/types";

const ERAS: Era[] = ["1950s", "1960s", "1970s", "1980s", "1990s", "2000s", "2010s", "2020s"];
const LANGUAGES: Language[] = ["Cantonese", "Toishanese", "Mandarin", "English"];
const REVIEWS: Array<ReviewStatus | "all"> = ["all", "new", "approved", "featured", "hidden"];

export function StoriesPage() {
  const { stories, places, place, contributor, campaign, campaigns } = usePortal();
  const [query, setQuery] = useState("");
  const [review, setReview] = useState<ReviewStatus | "all">("all");
  const [theme, setTheme] = useState<Theme | "all">("all");
  const [placeID, setPlaceID] = useState("all");
  const [era, setEra] = useState<Era | "all">("all");
  const [language, setLanguage] = useState<Language | "all">("all");
  const [sharing, setSharing] = useState<Sharing | "all">("all");
  const [campaignID, setCampaignID] = useState("all");
  const [openID, setOpenID] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stories
      .filter((s) => review === "all" || s.review === review)
      .filter((s) => theme === "all" || s.themes.includes(theme))
      .filter((s) => placeID === "all" || s.placeId === placeID)
      .filter((s) => era === "all" || s.era === era)
      .filter((s) => language === "all" || s.language === language)
      .filter((s) => sharing === "all" || s.sharing === sharing)
      .filter((s) => campaignID === "all" || s.campaignId === campaignID)
      .filter((s) => {
        if (!q) return true;
        const person = contributor(s.contributorId);
        return [s.title, s.titleZh, s.summary, s.summaryZh, ...s.body, ...s.bodyZh, s.excerpt, person.name, person.nameZh ?? "", place(s.placeId).name]
          .some((text) => text.toLowerCase().includes(q));
      })
      .sort((a, b) => b.recordedAt.localeCompare(a.recordedAt));
  }, [stories, query, review, theme, placeID, era, language, sharing, campaignID, contributor, place]);

  const counts = (value: ReviewStatus | "all") => value === "all" ? stories.length : stories.filter((s) => s.review === value).length;

  const exportCSV = () => downloadCSV(
    "knit-stories.csv",
    ["Title", "Title (Chinese)", "Told by", "Place", "Era", "Language", "Themes", "Campaign", "Sharing", "Review", "Recorded", "Length", "Summary"],
    filtered.map((s: Story) => [
      s.title, s.titleZh, contributor(s.contributorId).name, place(s.placeId).name, s.era, s.language,
      s.themes.join("; "), campaign(s.campaignId)?.title ?? "", SHARING_LABELS[s.sharing], REVIEW_LABELS[s.review],
      s.recordedAt, duration(s.durationSeconds), s.summary,
    ]),
  );

  const open = stories.find((s) => s.id === openID);

  return (
    <Page
      title="Stories"
      subtitle="Every contribution to your space. Review, tag and organize them."
      actions={<button className="button" onClick={exportCSV}>Export CSV ({filtered.length})</button>}
    >
      <div className="chip-group" role="group" aria-label="Review status">
        {REVIEWS.map((value) => (
          <button key={value} className="button small" aria-pressed={review === value} onClick={() => setReview(value)}>
            {value === "all" ? "All" : REVIEW_LABELS[value]} · {counts(value)}
          </button>
        ))}
      </div>
      <div className="filters story-filters">
        <input type="search" placeholder="Search titles, stories, people, places (English or 中文)" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={theme} onChange={(e) => setTheme(e.target.value as Theme | "all")} aria-label="Theme">
          <option value="all">All themes</option>
          {THEMES.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select value={placeID} onChange={(e) => setPlaceID(e.target.value)} aria-label="Place">
          <option value="all">All places</option>
          {places.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <select value={era} onChange={(e) => setEra(e.target.value as Era | "all")} aria-label="Era">
          <option value="all">All eras</option>
          {ERAS.map((e) => <option key={e}>{e}</option>)}
        </select>
        <select value={language} onChange={(e) => setLanguage(e.target.value as Language | "all")} aria-label="Language">
          <option value="all">All languages</option>
          {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
        </select>
        <select value={sharing} onChange={(e) => setSharing(e.target.value as Sharing | "all")} aria-label="Sharing">
          <option value="all">Any sharing</option>
          <option value="community">{SHARING_LABELS.community}</option>
          <option value="archive">{SHARING_LABELS.archive}</option>
        </select>
        <select value={campaignID} onChange={(e) => setCampaignID(e.target.value)} aria-label="Campaign">
          <option value="all">All campaigns</option>
          {campaigns.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
      </div>

      <section className="card" style={{ padding: 8, overflowX: "auto" }}>
        <table className="data">
          <thead>
            <tr>
              <th>Story</th>
              <th>Told by</th>
              <th className="hide-narrow">Place</th>
              <th className="hide-medium">Era</th>
              <th className="hide-narrow">Themes</th>
              <th>Status</th>
              <th className="hide-medium">Recorded</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => {
              const person = contributor(s.contributorId);
              return (
                <tr key={s.id} className="clickable" onClick={() => setOpenID(s.id)}>
                  <td>
                    <div className="story-cell">
                      <img className="thumb" src={s.photo} alt="" />
                      <div>
                        <div className="title">{s.title}</div>
                        <div className="zh">{s.titleZh} · {s.language} · {duration(s.durationSeconds)}</div>
                      </div>
                    </div>
                  </td>
                  <td className="told-by">{person.name}<div className="zh">{person.nameZh}</div></td>
                  <td className="hide-narrow">{place(s.placeId).name}</td>
                  <td className="hide-medium">{s.era}</td>
                  <td className="hide-narrow"><div className="tags">{s.themes.map((t) => <ThemeTag key={t} theme={t} />)}</div></td>
                  <td>
                    <ReviewBadge review={s.review} />
                    {s.sharing === "archive" && <div className="zh nowrap" style={{ marginTop: 4 }}>Archive only</div>}
                  </td>
                  <td className="hide-medium nowrap">{shortDate(s.recordedAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="muted" style={{ padding: 16 }}>No stories match these filters.</p>}
      </section>

      {open && <StoryDrawer story={open} onClose={() => setOpenID(null)} />}
    </Page>
  );
}
