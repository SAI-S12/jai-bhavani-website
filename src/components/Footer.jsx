import { company, navLinks, services } from "../data";
import { Logo, MailIcon, PhoneIcon, PinIcon } from "./icons";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer>
      <div className="wrap fgrid">
        <div className="fbrand">
          <a className="logo" href="#top" aria-label="Back to top">
            <Logo />
            <span>
              <b>JAI BHAVANI</b>
              <small>Housekeeping Works</small>
            </span>
          </a>
          <p>
            Housekeeping and facility management for schools, colleges, offices, hospitals and hostels across
            Hyderabad, with over 18 years of experience.
          </p>
          <p className="ftag">{company.tagline}</p>
        </div>

        <div>
          <h4>Quick links</h4>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Our services</h4>
          <ul>
            {services.slice(0, 6).map((s) => (
              <li key={s}>
                <a href="#services">{s}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact us</h4>
          <ul className="fcontact">
            <li className="who">
              <b>{company.partner}</b>
              <br />
              Managing Partner
            </li>
            {company.phones.map((p) => (
              <li key={p.tel}>
                <PhoneIcon size={16} />
                <a href={`tel:${p.tel}`}>{p.label}</a>
              </li>
            ))}
            <li>
              <MailIcon size={16} />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <PinIcon size={16} />
              {company.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="fbottom">
        <div className="wrap">
          <span>
            © {year} {company.name}. All rights reserved.
          </span>
          <span>{company.footerLine}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
