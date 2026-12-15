import { Page } from "../components/Page";
import { shortDate } from "../data/format";
import { organization } from "../data/sample";
import { usePortal } from "../data/store";

export function SettingsPage() {
  const { dispatch } = usePortal();
  return (
    <Page title="Settings" subtitle="Your organization, staff and plan.">
      <div className="grid halves">
        <section className="card">
          <h2>Organization</h2>
          <dl className="kv">
            <dt>Name</dt><dd>{organization.name}</dd>
            <dt>Space in the app</dt><dd>{organization.spaceName}</dd>
            <dt>Plan</dt><dd>{organization.plan}</dd>
            <dt>Access until</dt><dd>{shortDate(organization.accessUntil)}</dd>
          </dl>
        </section>
        <section className="card">
          <h2>Staff</h2>
          <table className="data">
            <tbody>
              {organization.staff.map((member) => (
                <tr key={member.email}>
                  <td><div className="title">{member.name}</div><div className="zh">{member.email}</div></td>
                  <td>{member.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="small muted">Owners manage staff and campaigns. Curators review and tag stories. Viewers can read and export.</p>
        </section>
      </div>
      <section className="card">
        <h2>Privacy</h2>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          <li>Each contributor chooses, per story, to share it with the community or with your staff only.</li>
          <li>Stories kept private, and anything in people's family spaces, are never visible to your organization.</li>
          <li>Only approved stories that the contributor shared are shown to other members or on public pages.</li>
        </ul>
      </section>
      <section className="card">
        <h2>Demo</h2>
        <p className="small" style={{ marginTop: 0 }}>Review actions, tag edits and new campaigns are saved in this browser. Reset to start the demo again.</p>
        <button className="button" onClick={() => dispatch({ type: "reset" })}>Reset sample data</button>
      </section>
    </Page>
  );
}
