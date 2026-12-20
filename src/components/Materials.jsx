import { chemicals, tools } from "../data";

export default function Materials() {
  return (
    <section className="band" id="materials">
      <div className="wrap g2">
        <div>
          <h2>Diversey chemicals and a full tool kit</h2>
          <p className="lead">
            We use professional-grade Diversey chemicals for cleaning, hygiene and sanitation. Every chemical, tool
            and consumable comes from our side, including garden tools, fertiliser and soil.
          </p>
          <div className="chem">
            {chemicals.map((c) => (
              <span key={c.code}>
                <b>{c.code}</b>
                {c.name}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3>Tools and consumables we bring</h3>
          <ul className="tools">
            {tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
