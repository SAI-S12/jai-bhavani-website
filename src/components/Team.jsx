import { included, roles, schoolTeam } from "../data";
import CountUp from "./CountUp";

const total = schoolTeam.reduce((sum, t) => sum + t.count, 0);
const largest = Math.max(...schoolTeam.map((t) => t.count));

export default function Team() {
  return (
    <section className="band" id="team">
      <div className="wrap g2">
        <div>
          <h2>Trained staff, each with a clear job</h2>
          <p className="lead">Every site gets a supervisor and a team sized to its area.</p>
          <div className="roles">
            {roles.map((r) => (
              <div className={`role${r.duties ? " lead-role" : ""}`} key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                {r.duties && (
                  <ul className="duties">
                    {r.duties.map((d) => (
                      <li key={d.title}>
                        <span className="tick" />
                        <div>
                          <b>{d.title}</b>
                          <span>{d.text}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
        <aside className="deploy" aria-label="Example school deployment">
          <h3>A typical school campus team</h3>
          <div className="big">
            <CountUp value={total} /> staff
          </div>
          {schoolTeam.map((t) => (
            <div className="bar" key={t.role}>
              <span>{t.role}</span>
              <i style={{ width: `${(t.count / largest) * 100}%` }} />
              <em>{t.count}</em>
            </div>
          ))}
          <ul className="inc">
            {included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="note">
            Team size and rates are fixed after a site visit and can be negotiated to the service you need.
          </p>
        </aside>
      </div>
    </section>
  );
}
