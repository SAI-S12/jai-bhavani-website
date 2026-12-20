import { quality, standards } from "../data";

const groups = [
  { title: "Quality, safety and hygiene standards", items: quality },
  { title: "On your premises", items: standards },
];

export default function Standards() {
  return (
    <section className="band std" id="standards">
      <div className="wrap">
        <h2>How we work</h2>
        <p className="lead">Trained staff working to set standards, on a schedule built around your institution.</p>
        {groups.map((g) => (
          <div className="sgroup" key={g.title}>
            <h3>{g.title}</h3>
            <ol>
              {g.items.map((s) => (
                <li key={s.title}>
                  <b>{s.title}</b>
                  <span>{s.text}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
