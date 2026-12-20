import { company } from "../data";

export default function About() {
  return (
    <section className="band" id="about">
      <div className="wrap g2">
        <div>
          <h2>A housekeeping partner for the long term</h2>
          <p className="lead">
            {company.name} provides housekeeping manpower and facility maintenance to educational institutions,
            corporate offices, hospitals, industries and residential complexes. Our managing partner,{" "}
            {company.partner}, has run the business for over 18 years from Nacharam, Hyderabad.
          </p>
          <p className="lead">
            We staff the site, supply every chemical, tool and machine, and supervise the work every day, so your
            administration has one point of contact for cleanliness.
          </p>
        </div>
        <div className="vm">
          <div>
            <h3>Our vision</h3>
            <p>To be the most trusted and reliable housekeeping partner in India, creating clean, safe and healthy environments.</p>
          </div>
          <div>
            <h3>Our mission</h3>
            <p>To deliver superior cleaning services with professional standards, safety, care and customer satisfaction.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
