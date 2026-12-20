import { sectors, services } from "../data";

export default function Services() {
  return (
    <section className="band alt" id="services">
      <div className="wrap">
        <h2>Complete cleaning under one contract</h2>
        <p className="lead">From daily classroom cleaning to garden upkeep, one team covers the whole premises.</p>
        <ul className="svc">
          {services.map((s) => (
            <li key={s}>
              <span className="tick" />
              {s}
            </li>
          ))}
        </ul>
        <div className="sectors" aria-label="Sectors we serve">
          {sectors.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
