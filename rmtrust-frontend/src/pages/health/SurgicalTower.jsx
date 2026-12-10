// src/pages/health/SurgicalTower.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaClock, FaHandHoldingHeart, FaPlay } from "react-icons/fa6";

const facilities = [
  {
    name: "Gynae OT",
    text: "An operation theatre for gynaecological surgery, so mothers can get safe care free of cost.",
  },
  {
    name: "General OT",
    text: "A general surgery theatre for everyday operations that families could never afford.",
  },
  {
    name: "Orthopedic OT",
    text: "A theatre for bone and joint surgery, helping patients walk and work again.",
  },
  {
    name: "ICU",
    text: "Intensive care for patients who need close and constant monitoring after surgery or serious illness.",
  },
  {
    name: "NICU",
    text: "Specialised care for newborns who need extra support in their first days.",
  },
  {
    name: "Emergency",
    text: "Emergency care for critical patients, around the clock.",
  },
];

export default function SurgicalTower() {
  const [active, setActive] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <>
      <header className="tower-hero">
        <div className="tower-hero-inner">
          <span className="eyebrow">Health Services / Surgical Tower</span>
          <h1 className="display">Our new building is rising.</h1>
          <p>
            A new multi-storey facility is being built so more patients can
            receive surgery and specialised care, free of cost.
          </p>

          <div className="tower-badges">
            <span>
              <FaHandHoldingHeart /> Free treatment
            </span>
            <span>
              <FaClock /> 24/7 care
            </span>
          </div>

          <div className="hero-actions">
            <Link to="/bank-details" className="btn btn-coral">
              Support the Tower <FaArrowRight />
            </Link>
          </div>
        </div>
      </header>

      <section className="block">
        <div className="block-wrap">
          <span className="eyebrow">Watch it rise</span>
          <h2 className="block-title">See the tower take shape.</h2>

          <div className="video-frame">
            {videoFailed ? (
              <div className="cinema-missing">
                <FaPlay />
                <p>This video is not available yet.</p>
              </div>
            ) : (
              <video
                controls
                preload="metadata"
                poster="/assets/aistudio/banner3_d2d5a7a0.jpg"
                onError={() => setVideoFailed(true)}
              >
                <source src="/video/surgical-tower.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}
          </div>
        </div>
      </section>

      <section className="tower-dark">
        <div className="block-wrap">
          <span className="eyebrow">What the tower will hold</span>
          <h2 className="block-title">Six facilities. One roof.</h2>

          <div className="tower-grid">
            <div className="tower-stack" role="tablist" aria-label="Tower facilities">
              <div className="tower-top">Still rising…</div>

              {facilities.map((f, i) => (
                <button
                  key={f.name}
                  role="tab"
                  aria-selected={active === i}
                  className={`tower-floor ${active === i ? "active" : ""}`}
                  onClick={() => setActive(i)}
                >
                  {f.name}
                </button>
              ))}
            </div>

            <div className="tower-detail" key={active}>
              <span className="tower-detail-num">0{active + 1}</span>
              <h3>{facilities[active].name}</h3>
              <p>{facilities[active].text}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-inner">
          <h2>Help us build the next floor.</h2>
          <div className="hero-actions">
            <Link to="/bank-details" className="btn btn-coral">
              Support the Tower <FaArrowRight />
            </Link>
            <Link to="/media/gallery" className="btn btn-outline">
              See the gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}