import { useEffect, useState } from "react";
import { REVIEW_LABELS, SHARING_HELP, SHARING_LABELS, THEMES, duration, shortDate } from "../data/format";
import { usePortal } from "../data/store";
import type { ReviewStatus, Story } from "../data/types";
import { ReviewBadge, ThemeTag } from "./Bits";

/** Everything about one story, with review actions, in a panel on the right. */
export function StoryDrawer({ story, onClose }: { story: Story; onClose: () => void }) {
  const { place, contributor, campaign, dispatch } = usePortal();
  const [showChinese, setShowChinese] = useState(false);
  const [editingThemes, setEditingThemes] = useState(false);
  const person = contributor(story.contributorId);
  const where = place(story.placeId);
  const fromCampaign = campaign(story.campaignId);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const setReview = (review: ReviewStatus) => dispatch({ type: "review", storyID: story.id, review });
  const actions: ReviewStatus[] = ["approved", "featured", "hidden"];

  return (
    <>
      <div className="scrim" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={story.title}>
        <div className="drawer-head">
          <div>
            <ReviewBadge review={story.review} />
            <h2 style={{ marginTop: 8 }}>{showChinese ? story.titleZh : story.title}</h2>
            <div className="muted small">{showChinese ? story.title : story.titleZh}</div>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="drawer-body">
          <figure className="story-photo">
            <img src={story.photo} alt="" />
            <figcaption>Placeholder illustration (sample)</figcaption>
          </figure>

          <div className="player" aria-label="Recording">
            <button className="play" aria-label="Play recording (not available in the demo)" title="Audio isn't included in the sample data">▶</button>
            <div className="wave" aria-hidden="true">
              {Array.from({ length: 48 }, (_, i) => (
                <span key={i} style={{ height: `${25 + Math.abs(Math.sin(i * 1.7 + story.durationSeconds)) * 75}%` }} />
              ))}
            </div>
            <span className="small muted">{duration(story.durationSeconds)}</span>
          </div>

          <div>
            <div className="section-label" style={{ display: "flex", alignItems: "center", gap: 8 }}>
              Story
              <div className="chip-group" style={{ marginLeft: "auto" }}>
                <button className="button small" aria-pressed={!showChinese} onClick={() => setShowChinese(false)}>English</button>
                <button className="button small" aria-pressed={showChinese} onClick={() => setShowChinese(true)}>中文</button>
              </div>
            </div>
            <div className="story-body" lang={showChinese ? "zh-Hant" : "en"}>
              {(showChinese ? story.bodyZh : story.body).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
          </div>

          {story.excerpt && (
            <div>
              <div className="section-label">Transcript excerpt · {story.language}</div>
              <blockquote className="excerpt">{story.excerpt}</blockquote>
            </div>
          )}

          <div>
            <div className="section-label" style={{ display: "flex", alignItems: "center" }}>
              Themes
              <button className="button small" style={{ marginLeft: "auto" }} onClick={() => setEditingThemes((v) => !v)}>
                {editingThemes ? "Done" : "Edit"}
              </button>
            </div>
            {editingThemes ? (
              <div className="chip-group">
                {THEMES.map((theme) => {
                  const on = story.themes.includes(theme);
                  return (
                    <button
                      key={theme}
                      className="button small"
                      aria-pressed={on}
                      onClick={() => dispatch({
                        type: "themes",
                        storyID: story.id,
                        themes: on ? story.themes.filter((t) => t !== theme) : [...story.themes, theme],
                      })}
                    >
                      {theme}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="tags">{story.themes.map((t) => <ThemeTag key={t} theme={t} />)}</div>
            )}
          </div>

          <dl className="kv">
            <dt>Told by</dt>
            <dd>{person.name}{person.nameZh ? ` (${person.nameZh})` : ""}, {person.ageRange}</dd>
            {person.recordedBy && (<><dt>Recorded with</dt><dd>{person.recordedBy}</dd></>)}
            <dt>Place</dt>
            <dd>{where.name} · {where.nameZh}</dd>
            <dt>Era</dt>
            <dd>{story.era}</dd>
            <dt>Language</dt>
            <dd>{story.language}</dd>
            <dt>Campaign</dt>
            <dd>{fromCampaign?.title ?? "None"}</dd>
            <dt>Recorded</dt>
            <dd>{shortDate(story.recordedAt)}</dd>
          </dl>

          <div className="notice">
            <strong>{SHARING_LABELS[story.sharing]}.</strong> {SHARING_HELP[story.sharing]}
          </div>

          <div>
            <div className="section-label">Review</div>
            <div className="chip-group">
              {actions.map((review) => (
                <button
                  key={review}
                  className={`button small${review === "approved" && story.review === "new" ? " primary" : ""}`}
                  aria-pressed={story.review === review}
                  disabled={review === "featured" && story.sharing !== "community"}
                  title={review === "featured" && story.sharing !== "community" ? "Only stories shared with the community can be featured" : undefined}
                  onClick={() => setReview(story.review === review ? "new" : review)}
                >
                  {REVIEW_LABELS[review]}
                </button>
              ))}
            </div>
            <p className="small muted" style={{ marginBottom: 0 }}>
              Approved stories that the contributor shared appear to other members of the space. Featured stories lead the
              public page and the campaign's QR codes.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
