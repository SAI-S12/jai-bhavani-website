import { company, stats } from "../data";
import CountUp from "./CountUp";

export default function Hero() {
  return (
    <section className="hero band">
      <div className="wrap">
        <div>
          <p className="tag">{company.tagline}</p>
          <h1>Housekeeping and facility management for campuses, offices and hospitals in Hyderabad</h1>
          <p className="lead">
            Trained staff, professional machinery and Diversey chemicals, managed by an on-site supervisor. One
            monthly contract covers the people, the materials and the equipment.
          </p>
          <div className="cta">
            <a className="btn y" href="#contact">
              Request a site visit
            </a>
            <a className="btn o" href={`tel:${company.phones[0].tel}`}>
              Call {company.phones[0].label}
            </a>
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.label}>
                <b>
                  <CountUp value={s.value} />
                </b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="photo">
          <img
            src="/img/hero.jpg"
            alt="Jai Bhavani staff in navy uniforms vacuuming, running a floor scrubber and a single-disc machine, and wiping glass in a bright corridor"
            width="1090"
            height="425"
          />
        </div>
      </div>
    </section>
  );
}
