// src/components/DonorsSection.jsx
// Our Donors: two scrolling logo strips (opposite directions, pause on hover).
// Used on the Home page (with a heading) and on the /donors page (heading is in that page's hero).

import { useState } from "react";

export const donors = [
  { name: "Bank Alfalah", abbr: "BA", color: "#dc2127", logo: "" },
  { name: "MCB Islamic Bank", abbr: "MI", color: "#0b8a3e", logo: "" },
  { name: "Aga Khan University", abbr: "AK", color: "#0a5ca8", logo: "" },
  { name: "Shakarganj Food Products", abbr: "SG", color: "#b8121f", logo: "" },
  { name: "Nimir", abbr: "NI", color: "#0b6696", logo: "" },
  { name: "United Charter", abbr: "UC", color: "#e55b13", logo: "" },
  { name: "Fast Cables", abbr: "FC", color: "#0b7a35", logo: "" },
  { name: "ATCO", abbr: "AT", color: "#0a66c2", logo: "" },
  { name: "Confiz", abbr: "CZ", color: "#6e249b", logo: "" },
  { name: "Bard Foundation", abbr: "BF", color: "#0b846d", logo: "" },
  { name: "UMT", abbr: "UM", color: "#7d1d1d", logo: "" },
  { name: "Don Valley", abbr: "DV", color: "#1b386b", logo: "" },
  { name: "Starlet", abbr: "ST", color: "#d10a5e", logo: "" },
];

const rowOne = donors.slice(0, 7);
const rowTwo = donors.slice(7);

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
  return (
    <>
      <span className="donor-badge" style={{ background: donor.color }}>
        {donor.abbr}
      </span>
      <span className="mark-text" style={{ color: donor.color }}>
        {donor.name}
      </span>
    </>
  );
}

function MarqueeRow({ list, reverse }) {
  return (
    <div className="marquee">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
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
  return (
    <section className="marquee-dark" id="donors">
      {withHeading && (
        <div className="marquee-title">
          <h2>
            Our <span>Donors</span>
          </h2>
          <p>Trusted partners standing with us to give patients free treatment.</p>
        </div>
      )}

      <MarqueeRow list={rowOne} />
      <MarqueeRow list={rowTwo} reverse />
    </section>
  );
}