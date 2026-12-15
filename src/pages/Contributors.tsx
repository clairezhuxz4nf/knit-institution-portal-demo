import { Page } from "../components/Page";
import { downloadCSV } from "../components/Bits";
import { duration, shortDate } from "../data/format";
import { usePortal } from "../data/store";

export function ContributorsPage() {
  const { contributors, stories } = usePortal();
  const rows = contributors.map((person) => {
    const own = stories.filter((s) => s.contributorId === person.id);
    return {
      person,
      count: own.length,
      seconds: own.reduce((sum, s) => sum + s.durationSeconds, 0),
      archiveOnly: own.filter((s) => s.sharing === "archive").length,
    };
  }).sort((a, b) => b.count - a.count);
  const volunteer = contributors.filter((c) => c.recordedBy).length;

  const exportCSV = () => downloadCSV(
    "knit-contributors.csv",
    ["Name", "Chinese name", "Age", "Language", "Joined via", "Joined", "Recorded with", "Stories"],
    rows.map(({ person, count }) => [person.name, person.nameZh ?? "", person.ageRange, person.language, person.joinedVia, person.joinedAt, person.recordedBy ?? "", String(count)]),
  );

  return (
    <Page
      title="Contributors"
      subtitle={`${contributors.length} people have shared stories; ${volunteer} recorded with help from family or volunteers.`}
      actions={<button className="button" onClick={exportCSV}>Export CSV</button>}
    >
      <section className="card" style={{ padding: 8, overflowX: "auto" }}>
        <table className="data">
          <thead>
            <tr>
              <th>Name</th>
              <th className="hide-narrow">Age</th>
              <th className="hide-narrow">Language</th>
              <th>Joined</th>
              <th className="hide-narrow">Recorded with</th>
              <th>Stories</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ person, count, seconds, archiveOnly }) => (
              <tr key={person.id}>
                <td><div className="title">{person.name}</div><div className="zh">{person.nameZh}</div></td>
                <td className="hide-narrow">{person.ageRange}</td>
                <td className="hide-narrow">{person.language}</td>
                <td>{shortDate(person.joinedAt)}<div className="zh">{person.joinedVia}</div></td>
                <td className="hide-narrow">{person.recordedBy ?? "Themselves"}</td>
                <td>
                  <strong>{count}</strong> <span className="zh">· {duration(seconds)}</span>
                  {archiveOnly > 0 && <div className="zh">{archiveOnly} archive only</div>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <p className="small muted">
        Contributors choose for each story whether to share it with the community or with your staff only. Stories they
        keep private never reach the portal.
      </p>
    </Page>
  );
}
