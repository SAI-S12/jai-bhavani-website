import { useEffect } from "react";

// Elements that fade and slide in as they scroll into view.
// Items in the same parent appear one after another (staggered).
const SELECTOR = [
  ".band h2",
  ".band .lead",
  ".client",
  ".why li",
  ".vm > div",
  ".svc li",
  ".sectors span",
  ".role",
  ".deploy",
  ".m",
  ".chem span",
  ".tools li",
  ".std li",
  ".steps li",
  ".cards li",
  ".contact form",
].join(",");

export default function useReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = [...document.querySelectorAll(SELECTOR)];
    els.forEach((el) => {
      const index = [...el.parentElement.children].indexOf(el);
      el.style.setProperty("--d", `${Math.min(index, 8) * 70}ms`);
      el.classList.add("reveal");
    });

    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            reveal.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => reveal.observe(el));
    return () => reveal.disconnect();
  }, []);
}
