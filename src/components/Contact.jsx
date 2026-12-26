import { company } from "../data";
import { MailIcon, PhoneIcon, PinIcon } from "./icons";


const steps = [
  { title: "Tell us about your site", text: "Call or email us." },
  { title: "We visit your premises", text: "We look at the area, floors and footfall." },
  { title: "You get a written quotation", text: "Team size, machines and monthly cost." },
];

export default function Contact() {
  return (
    <section className="band contact" id="contact">
      <div className="wrap cgrid">
        <div className="cinfo">
          <h2>Get a quotation for your premises</h2>
          <p className="lead">We visit your site, estimate the team and machines you need, and send a written quotation.</p>

          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="num">{i + 1}</span>
                <div>
                  <b>{s.title}</b>
                  <span>{s.text}</span>
                </div>
              </li>
            ))}
          </ol>

          <ul className="cards">
            <li>
              <span className="ic">
                <PhoneIcon size={20} color="#0a2466" />
              </span>
              <div>
                <small>Call us</small>
                {company.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`}>
                    {p.label}
                  </a>
                ))}
              </div>
            </li>
            <li>
              <span className="ic">
                <MailIcon size={20} color="#0a2466" />
              </span>
              <div>
                <small>Email</small>
                <a href={`mailto:${company.email}`}>
                  {company.email.split("@")[0]}
                  <wbr />@{company.email.split("@")[1]}
                </a>
              </div>
            </li>
            <li>
              <span className="ic">
                <PinIcon size={20} color="#0a2466" />
              </span>
              <div>
                <small>Office</small>
                <span>
                  {company.partner}, Managing Partner
                  <br />
                  {company.address}
                </span>
              </div>
            </li>
          </ul>
        </div>

        <div className="mapcard">
          <div className="mapframe">
            <iframe
              title={`Map showing ${company.name}, ${company.address}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(company.address)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <span className="maptag">
              <PinIcon size={14} color="#0a2466" />
              Visit us
            </span>
          </div>
          <div className="mapbody">
            <span className="ic">
              <PinIcon size={22} color="#0a2466" />
            </span>
            <div>
              <h3>{company.name}</h3>
              <p>{company.address}</p>
            </div>
          </div>
          <div className="mapbtns">
            <a
              className="btn y"
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(company.address)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
            </a>
            <a className="btn o" href={`tel:${company.phones[0].tel}`}>
              <PhoneIcon size={18} color="currentColor" />
              Call {company.phones[0].label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
