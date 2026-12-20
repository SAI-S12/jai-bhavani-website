import { useEffect, useState } from "react";
import { company, navLinks } from "../data";
import { Logo, MailIcon, PhoneIcon, PinIcon } from "./icons";

export default function Header() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Highlight the menu link of the section currently on screen.
  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean);
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));

    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // The last section can be too short to reach the middle of the screen.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive("#contact");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      spy.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>
            <PhoneIcon size={15} />
            {company.phones.map((p, i) => (
              <a key={p.tel} href={`tel:${p.tel}`}>
                {i > 0 && " / "}
                {p.label}
              </a>
            ))}
          </span>
          <span className="tb-mail">
            <MailIcon size={15} />
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </span>
          <span className="tb-pin">
            <PinIcon size={15} />
            {company.address}
          </span>
        </div>
      </div>

      <header className={scrolled ? "scrolled" : ""}>
        <nav aria-label="Main">
          <a className="logo" href="#top" aria-label="Jai Bhavani Housekeeping Works, home">
            <Logo color="currentColor" />
            <span>
              <b>JAI BHAVANI</b>
              <small>Housekeeping Works</small>
            </span>
          </a>
          <div className={`links${open ? " open" : ""}`} id="menu">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={active === l.href ? "on" : ""}
                aria-current={active === l.href ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </div>
          <a className="btn b" href="#contact">
            Get a quote
          </a>
          <button
            type="button"
            className="burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </header>
    </>
  );
}
