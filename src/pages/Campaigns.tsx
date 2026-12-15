import { useState, type FormEvent } from "react";
import { QR } from "../components/Bits";
import { Page } from "../components/Page";
import { campaignStatus, formatCode, joinLink, shortDate } from "../data/format";
import { organization } from "../data/sample";
import { usePortal } from "../data/store";
import type { Campaign } from "../data/types";

export function CampaignsPage() {
  const { campaigns, stories } = usePortal();
  const [creating, setCreating] = useState(false);
  const [poster, setPoster] = useState<Campaign | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (campaign: Campaign) => {
    try {
      await navigator.clipboard.writeText(joinLink(campaign.joinCode));
      setCopied(campaign.id);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  return (
    <Page
      title="Campaigns"
      subtitle="Invite your community to contribute. People join with the code or by scanning the QR code in the Knit app."
      actions={<button className="button primary" onClick={() => setCreating(true)}>New campaign</button>}
    >
      {campaigns.map((campaign) => {
        const status = campaignStatus(campaign);
        const own = stories.filter((s) => s.campaignId === campaign.id);
        const people = new Set(own.map((s) => s.contributorId)).size;
        return (
          <section className="card campaign" key={campaign.id}>
            <div>
              <span className={`status ${status}`}>{status}</span>
              <h3>{campaign.title}</h3>
              <div className="muted small">{campaign.titleZh} · {shortDate(campaign.startsAt)} – {shortDate(campaign.endsAt)}</div>
              <p style={{ marginBottom: 12 }}>{campaign.description}</p>
              <div style={{ display: "flex", gap: 28, flexWrap: "wrap", alignItems: "flex-end" }}>
                <div>
                  <div className="muted small">Join code</div>
                  <div className="code">{formatCode(campaign.joinCode)}</div>
                </div>
                <div style={{ minWidth: 200, flex: 1 }}>
                  <div className="small"><strong>{own.length}</strong> of {campaign.goal} stories · <strong>{people}</strong> contributors</div>
                  <div className="progress" style={{ marginTop: 6 }}><div style={{ width: `${Math.min(100, (own.length / campaign.goal) * 100)}%` }} /></div>
                </div>
              </div>
              <div className="section-label" style={{ marginTop: 16 }}>Prompts shown in the app</div>
              <ol className="prompts">{campaign.prompts.map((p) => <li key={p}>{p}</li>)}</ol>
              <div className="chip-group" style={{ marginTop: 14 }}>
                <button className="button small" onClick={() => setPoster(campaign)}>Printable poster</button>
                <button className="button small" onClick={() => copy(campaign)}>{copied === campaign.id ? "Link copied" : "Copy join link"}</button>
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <QR value={joinLink(campaign.joinCode)} />
              <div className="small muted" style={{ marginTop: 6 }}>Scan with the Knit app</div>
            </div>
          </section>
        );
      })}

      {creating && <NewCampaign onClose={() => setCreating(false)} existingCodes={campaigns.map((c) => c.joinCode)} />}
      {poster && <Poster campaign={poster} onClose={() => setPoster(null)} />}
    </Page>
  );
}

function randomCode(existing: string[]): string {
  for (;;) {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    if (!existing.includes(code)) return code;
  }
}

function NewCampaign({ onClose, existingCodes }: { onClose: () => void; existingCodes: string[] }) {
  const { dispatch } = usePortal();
  const today = new Date().toISOString().slice(0, 10);
  const inThreeMonths = new Date(Date.now() + 90 * 86_400_000).toISOString().slice(0, 10);
  const [title, setTitle] = useState("");
  const [titleZh, setTitleZh] = useState("");
  const [description, setDescription] = useState("");
  const [startsAt, setStartsAt] = useState(today);
  const [endsAt, setEndsAt] = useState(inThreeMonths);
  const [goal, setGoal] = useState(30);
  const [prompts, setPrompts] = useState("What do you remember about this place?\nWho else should we hear this story from?");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || endsAt < startsAt) return;
    dispatch({
      type: "addCampaign",
      campaign: {
        id: `campaign-${Date.now()}`,
        title: title.trim(),
        titleZh: titleZh.trim() || title.trim(),
        description: description.trim(),
        startsAt,
        endsAt,
        goal: Math.max(1, goal),
        joinCode: randomCode(existingCodes),
        prompts: prompts.split("\n").map((p) => p.trim()).filter(Boolean),
      },
    });
    onClose();
  };

  return (
    <>
      <div className="scrim" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="New campaign">
        <div className="drawer-head">
          <h2>New campaign</h2>
          <button className="icon-button" onClick={onClose} aria-label="Close">×</button>
        </div>
        <form className="drawer-body form" onSubmit={submit}>
          <label className="field">Title<input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Voices of 8th Street" /></label>
          <label className="field">Title in Chinese (optional)<input value={titleZh} onChange={(e) => setTitleZh(e.target.value)} placeholder="八街之聲" /></label>
          <label className="field">What it's about<textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Shown to people when they join." /></label>
          <div className="form-row">
            <label className="field">Starts<input type="date" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} /></label>
            <label className="field">Ends<input type="date" value={endsAt} min={startsAt} onChange={(e) => setEndsAt(e.target.value)} /></label>
          </div>
          <label className="field">Goal (stories)<input type="number" min={1} value={goal} onChange={(e) => setGoal(Number(e.target.value))} /></label>
          <label className="field">Prompts, one per line<textarea value={prompts} onChange={(e) => setPrompts(e.target.value)} /></label>
          <p className="small muted" style={{ margin: 0 }}>Knit makes a 6-digit join code and a QR code for it.</p>
          <div className="chip-group">
            <button type="submit" className="button primary">Create campaign</button>
            <button type="button" className="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </aside>
    </>
  );
}

function Poster({ campaign, onClose }: { campaign: Campaign; onClose: () => void }) {
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Printable poster">
        <div className="drawer-head no-print">
          <h2>Printable poster</h2>
          <button className="icon-button" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="drawer-body">
          <div className="poster">
            <div className="muted small" style={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{organization.name}</div>
            <h3>{campaign.title}</h3>
            <div style={{ fontSize: 20, fontWeight: 600 }}>{campaign.titleZh}</div>
            <p className="small" style={{ marginTop: 10 }}>{campaign.prompts[0]}</p>
            <QR value={joinLink(campaign.joinCode)} />
            <div className="small muted">Scan with the Knit app, or enter code</div>
            <div className="code" style={{ marginTop: 4 }}>{formatCode(campaign.joinCode)}</div>
            <p className="small" style={{ marginTop: 14 }}>Share your memories in any language. 用任何語言分享你的回憶。</p>
          </div>
          <button className="button primary no-print" onClick={() => window.print()}>Print</button>
        </div>
      </aside>
    </>
  );
}
