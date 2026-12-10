// src/components/DonorsSection.jsx
// Our Donors: two scrolling logo strips (opposite directions, pause on hover + a pause button).
// Used on the Home page (with a heading) and on the /donors page (heading is in that page's hero).

import { useState } from "react";

// Donor / partner list (names from the requirements doc). EDIT THIS LIST to add or remove partners.
// "logo" = file name inside public/img/donors/ (leave "" to show the name as text).
export const donors = [
  { name: "Fast Cables", logo: "" },
  { name: "Bank Alfalah", logo: "" },
  { name: "MCB Islamic Bank", logo: "" },
  { name: "Aga Khan University", logo: "" },
  { name: "Shakarganj Foods", logo: "" },
  { name: "ATCO", logo: "" },
  { name: "Confiz", logo: "" },
  { name: "Bard Foundation", logo: "" },
  { name: "UMT", logo: "" },
  { name: "Don Valley", logo: "" },
  { name: "Starlet", logo: "" },
];

// One partner mark: the logo image, or the name as text if there is no logo
// (or the image file could not be loaded).
function DonorMark({ donor }) {
  const [failed, setFailed] = useState(false);

  if (donor.logo && !failed) {
    return (
      <img
        src={`/img/donors/${donor.logo}`}
        alt={donor.name}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    );
  }
  return <span className="mark-text">{donor.name}</span>;
}

// One scrolling strip. The list is shown twice so the loop looks endless.
// The second copy is hidden from screen readers so names are not read twice.
function MarqueeRow({ list, reverse, paused }) {
  return (
    <div className="marquee">
      <div
        className={`marquee-track ${reverse ? "reverse" : ""} ${paused ? "paused" : ""}`}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} className="marquee-set" aria-hidden={copy === 1}>
            {list.map((d) => (
              <li key={`${copy}-${d.name}`} className="marquee-item">
                <DonorMark donor={d} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function DonorsSection({ withHeading = true }) {
  const [paused, setPaused] = useState(false); // true when the visitor pressed Pause

  // Second strip shows the list in reverse order
  const reversed = [...donors].reverse();

  return (
    <section className="marquee-dark" id="donors">
      {/* Heading (Home page only) */}
      {withHeading && (
        <div className="marquee-title">
          <h2>Our Donors</h2>
          <p>Trusted partners standing with us to give patients free treatment.</p>
        </div>
      )}

      <div className="marquee-head">
        <span className="eyebrow">Standing with us</span>

        {/* Pause / play (helps visitors who find moving text hard to read) */}
        <button
          className="marquee-toggle"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <MarqueeRow list={donors} paused={paused} />
      <MarqueeRow list={reversed} reverse paused={paused} />
    </section>
  );
}