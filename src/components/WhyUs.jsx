import { whyUs } from "../data";

// Simple line icons, one per reason.
const paths = {
  shield: "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3zm-3.5 9 2.5 2.5 5-5",
  people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-6 9c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 0 1 0 5.5m2 9c0-2.6-1.3-4.8-3-5.6",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm7.4-1.6.1-1.4-.1-1.4 2-1.6-2-3.4-2.4.9a7 7 0 0 0-2.4-1.4L14 3h-4l-.6 2.5A7 7 0 0 0 7 6.9l-2.4-.9-2 3.4 2 1.6L4.5 12l.1 1.4-2 1.6 2 3.4 2.4-.9a7 7 0 0 0 2.4 1.4L10 21h4l.6-2.5a7 7 0 0 0 2.4-1.4l2.4.9 2-3.4z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-13v4.5l3 2",
  tag: "M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9zm4.5-4.5h.01",
  hands: "M2 12l4-4 4 2 3-2 3 1 6 4m-20-1 5 5 2-1 3 3 2-1 4 1 3-3M9 13l3 3",
};

export default function WhyUs() {
  return (
    <section className="band why" aria-labelledby="why-title">
      <div className="wrap">
        <h2 id="why-title">Why institutions choose us</h2>
        <ul>
          {whyUs.map((w) => (
            <li key={w.title}>
              <span className="wic">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={paths[w.icon]} />
                </svg>
              </span>
              <b>{w.title}</b>
              <span>{w.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
