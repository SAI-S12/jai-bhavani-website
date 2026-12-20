import { clients } from "../data";
import CountUp from "./CountUp";

export default function Clients() {
  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="wrap">
        <h2 id="clients-title">Trusted by leading education groups</h2>
        <ul className="clist">
          {clients.map((c) => (
            <li className="client" key={c.name}>
              <div className="n">
                <CountUp value={c.sites} />
                <small>sites</small>
              </div>
              <div>
                <b>{c.name}</b>
                <span>
                  {c.staff} staff{c.note && `, ${c.note}`}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
