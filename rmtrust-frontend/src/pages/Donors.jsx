// src/pages/Donors.jsx
// Our Donors page: hero, the scrolling strips, an alphabetical partner directory,
// and a "become a partner" band. The donor list lives in DonorsSection.jsx.

import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import DonorsSection, { donors } from "../components/DonorsSection";

export default function Donors() {
  // Directory is alphabetical
  const sorted = [...donors].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      {/* ===== Hero ===== */}
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Our Donors</span>
          <h1 className="display">Trusted partners. Shared mission.</h1>
          <p>
            Trusted partners standing with us to give patients free treatment.
          </p>
        </div>
      </header>

      {/* ===== Scrolling strips (heading is already in the hero above) ===== */}
      <DonorsSection withHeading={false} />

      {/* ===== Directory ===== */}
      <section className="block">
        <div className="block-wrap">
          <span className="eyebrow">Our partners</span>
          <h2 className="block-title">
            {donors.length} organisations. One cause.
          </h2>

          <ul className="partner-grid">
            {sorted.map((d, i) => (
              <li key={d.name} className="partner-cell">
                <span className="partner-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="partner-name">{d.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== Become a partner ===== */}
      <section className="cta-band">
        <div className="cta-inner">
          <h2>Want your organisation to stand with us?</h2>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-coral">
              Become a partner <FaArrowRight />
            </Link>
            <Link to="/bank-details" className="btn btn-outline">
              Donate Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}