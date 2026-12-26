import { machines } from "../data";

const totalMachines = machines.reduce((sum, m) => sum + m.qty, 0);

export default function Machinery() {
  return (
    <section className="band alt" id="machinery">
      <div className="wrap">
        <h2>Professional machines on every site</h2>
        <p className="lead">
          Mechanised cleaning covers large floors faster and more evenly than mops alone. A typical school campus gets{" "}
          <b className="hl">{totalMachines} machines</b>, all supplied and maintained by us.
        </p>
        <div className="mach">
          {machines.map((m) => (
            <article className="m" key={m.name}>
              <figure>
                <img src={`/img/${m.img}`} alt={m.name} loading="lazy" />
              </figure>
              <div>
                <span className="qty" aria-label={`${m.qty} supplied`}>
                  <b>{m.qty}</b> units
                </span>
                <h3>{m.name}</h3>
                <p>{m.use}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mnote">Counts are for a typical school campus; we size them to your premises.</p>
      </div>
    </section>
  );
}
