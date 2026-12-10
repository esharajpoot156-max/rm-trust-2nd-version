// src/pages/health/BloodDisorders.jsx
// Blood Disorders page: centred hero, directory of conditions, "need help" panels.

import { Link } from "react-router-dom";
import { FaArrowRight, FaPhone, FaLocationDot } from "react-icons/fa6";
import { contactInfo } from "../../data/navData";

// Conditions directory. "to" = the page it links to (null = no page yet).
// TODO: confirm with the client which blood disorders the trust treats.
const disorders = [
  {
    name: "Thalassemia",
    text: "Regular transfusions, medicines and testing for children with thalassemia.",
    to: "/health/thalassemia",
  },
  {
    name: "Hemophilia",
    text: "Clotting factor support and care for patients who bleed easily.",
    to: "/health/hemophilia",
  },
  {
    name: "Blood Cancer",
    text: "Treatment support for patients fighting blood cancer.",
    to: "/programs",
  },
  {
    name: "Aplastic Anaemia",
    text: "Care for patients whose bone marrow does not make enough blood cells.",
    to: null,
  },
  {
    name: "Other blood disorders",
    text: "If you are not sure what your child has, contact us and our team will guide you.",
    to: null,
  },
];

export default function BloodDisorders() {
  return (
    <>
      {/* ===== Centred hero ===== */}
      <header className="center-hero">
        <span className="eyebrow">Health Services / Blood Disorders</span>
        <h1 className="display">One promise for every blood disorder.</h1>
        <p>
          Whatever the diagnosis, no patient is turned away because they cannot
          pay.
        </p>
      </header>

      {/* ===== Directory of conditions ===== */}
      <section className="block">
        <div className="block-wrap">
          <span className="eyebrow">Conditions we treat</span>

          <div className="directory">
            {disorders.map((d, i) => {
              // Same content for linked and non-linked rows
              const content = (
                <>
                  <span className="dir-num">0{i + 1}</span>
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                  {d.to && <FaArrowRight className="dir-arrow" />}
                </>
              );

              return d.to ? (
                <Link key={d.name} to={d.to} className="dir-row">
                  {content}
                </Link>
              ) : (
                <div key={d.name} className="dir-row plain">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Need help? Two panels ===== */}
      <section className="block help-block">
        <div className="block-wrap help-grid">
          <div className="help-panel help-gold">
            <h2>Need help for a patient?</h2>
            <p>
              Treatment at the trust is free. Call us or visit, and our team will
              tell you what to bring.
            </p>
            <Link to="/contact" className="btn btn-dark">
              Contact us <FaArrowRight />
            </Link>
          </div>

          <div className="help-panel help-dark">
            <span className="eyebrow">Reach us</span>
            <a href={contactInfo.phoneLink} className="help-line">
              <FaPhone /> {contactInfo.phone}
            </a>
            <p className="help-line">
              <FaLocationDot /> {contactInfo.address}
            </p>
          </div>
        </div>
      </section>

      {/* ===== Donate band ===== */}
      <section className="cta-band">
        <div className="cta-inner">
          <h2>Help us treat more patients.</h2>
          <div className="hero-actions">
            <Link to="/bank-details" className="btn btn-coral">
              Donate Now <FaArrowRight />
            </Link>
            <Link to="/get-involved/blood-donor" className="btn btn-outline">
              Be a Blood Donor
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}