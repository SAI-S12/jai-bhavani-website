import { useEffect, useState } from "react";
import { company, navLinks } from "../data";
import { Logo, MailIcon, PhoneIcon, PinIcon } from "./icons";

// Glide to the section instead of jumping, and keep the #link in the address bar.
function scrollToSection(e) {
  const href = e.currentTarget.getAttribute("href");
  const target = document.querySelector(href);
  if (!target) return;
  e.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = reduce ? "auto" : "smooth";
  if (href === "#top") window.scrollTo({ top: 0, behavior });
  else target.scrollIntoView({ behavior, block: "start" });
  history.pushState(null, "", href);
}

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
          <a className="logo" href="#top" aria-label="Jai Bhavani Housekeeping Works, home" onClick={scrollToSection}>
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
                onClick={(e) => {
                  setOpen(false);
                  scrollToSection(e);
                }}
              >
                {l.label}
              </a>
            ))}
          </div>
          <a className="btn b" href="#contact" onClick={scrollToSection}>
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
