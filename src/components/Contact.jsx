import { useState } from "react";
import { company, premisesTypes } from "../data";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

const emptyForm = { name: "", phone: "", org: "", type: premisesTypes[0], area: "", msg: "" };

const steps = [
  { title: "Tell us about your site", text: "Send the form or call us." },
  { title: "We visit your premises", text: "We look at the area, floors and footfall." },
  { title: "You get a written quotation", text: "Team size, machines and monthly cost." },
];

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState(null); // { ok: boolean, text: string, link?: string }

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setStatus({ ok: false, text: "Please add your name and phone number." });
      return;
    }
    if (form.phone.replace(/\D/g, "").length < 10) {
      setStatus({ ok: false, text: "Please enter a valid 10-digit phone number." });
      return;
    }

    // Send the request as a pre-filled WhatsApp message to the company's number.
    const lines = [
      "*New site visit request* (from website)",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.org.trim() && `Organisation: ${form.org.trim()}`,
      `Premises: ${form.type}`,
      form.area.trim() && `Area: ${form.area.trim()}`,
      form.msg.trim() && `Need: ${form.msg.trim()}`,
    ].filter(Boolean);
    const link = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(link, "_blank", "noopener");

    setStatus({
      ok: true,
      text: `Thank you, ${form.name.trim()}. WhatsApp has opened with your request: tap Send there to reach us.`,
      link,
    });
  };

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

        <form onSubmit={submit} noValidate>
          <h3>Request a site visit</h3>
          <p className="fsub">Fields marked * are required.</p>
          <div className="row">
            <label>
              Your name *
              <input name="name" autoComplete="name" value={form.name} onChange={update} required />
            </label>
            <label>
              Phone *
              <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update} required />
            </label>
          </div>
          <div className="row">
            <label>
              Organisation
              <input name="org" autoComplete="organization" value={form.org} onChange={update} />
            </label>
            <label>
              Type of premises
              <select name="type" value={form.type} onChange={update}>
                {premisesTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Area or locality
            <input name="area" placeholder="e.g. Nacharam" value={form.area} onChange={update} />
          </label>
          <label>
            What do you need?
            <textarea
              name="msg"
              rows={3}
              placeholder="Daily cleaning, deep cleaning, garden upkeep, number of floors…"
              value={form.msg}
              onChange={update}
            />
          </label>
          <button className="btn wa" type="submit">
            <WhatsAppIcon />
            Send request on WhatsApp
          </button>
          {status && (
            <p className={`status ${status.ok ? "ok" : "err"}`} role="status">
              {status.text}
              {status.link && (
                <>
                  {" "}
                  WhatsApp didn't open?{" "}
                  <a href={status.link} target="_blank" rel="noopener noreferrer">
                    Open it here
                  </a>
                  .
                </>
              )}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
