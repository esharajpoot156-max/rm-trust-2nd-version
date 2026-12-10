// src/pages/welfare/Disaster.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaPhone,
  FaTriangleExclamation,
  FaBowlFood,
  FaGlassWater,
  FaKitMedical,
  FaTents,
  FaBed,
  FaSoap,
} from "react-icons/fa6";
import { contactInfo } from "../../data/navData";

const PACK_COST = 5000;

const phases = [
  {
    time: "First 24 hours",
    title: "Reach and rescue",
    text: "Teams move to the affected area, check on families and bring first aid, clean water and ready-to-eat food.",
  },
  {
    time: "First week",
    title: "Relief and shelter",
    text: "Relief packs, shelter, blankets and medicines reach families who have lost their homes or belongings.",
  },
  {
    time: "The weeks after",
    title: "Recover and rebuild",
    text: "Medical camps, follow-up care and support to help families get back on their feet.",
  },
];

const kit = [
  { icon: <FaBowlFood />, name: "Food" },
  { icon: <FaGlassWater />, name: "Clean water" },
  { icon: <FaKitMedical />, name: "Medicines" },
  { icon: <FaTents />, name: "Shelter" },
  { icon: <FaBed />, name: "Blankets" },
  { icon: <FaSoap />, name: "Hygiene items" },
];

export default function Disaster() {
  const [phase, setPhase] = useState(0);

  return (
    <>
      <header className="disaster-hero">
        <div className="hazard-bar" aria-hidden="true" />

        <div className="disaster-hero-inner">
          <span className="alert-tag">
            <FaTriangleExclamation /> Rapid response
          </span>
          <h1 className="display">When disaster strikes, we are already moving.</h1>
          <p>
            Food, clean water, medicines and shelter for families hit by floods,
            earthquakes and other emergencies.
          </p>

          <div className="hero-actions">
            <Link to="/bank-details" className="btn btn-coral">
              Donate to relief <FaArrowRight />
            </Link>
            <a href={contactInfo.phoneLink} className="btn btn-outline">
              <FaPhone /> {contactInfo.phone}
            </a>
          </div>
        </div>
      </header>

      <section className="block">
        <div className="block-wrap">
          <span className="eyebrow">How we respond</span>
          <h2 className="block-title">Help in three stages.</h2>

          <div className="phase-tabs" role="tablist" aria-label="Response phases">
            {phases.map((p, i) => (
              <button
                key={p.time}
                role="tab"
                aria-selected={phase === i}
                className={`phase-tab ${phase === i ? "active" : ""}`}
                onClick={() => setPhase(i)}
              >
                <span>0{i + 1}</span>
                {p.time}
              </button>
            ))}
          </div>

          <div className="phase-detail" key={phase}>
            <h3>{phases[phase].title}</h3>
            <p>{phases[phase].text}</p>
          </div>
        </div>
      </section>

      <section className="kit-dark">
        <div className="block-wrap">
          <span className="eyebrow">The relief pack</span>
          <h2 className="block-title">What one pack holds.</h2>

          <div className="kit-grid">
            {kit.map((k) => (
              <div key={k.name} className="kit-tile">
                {k.icon}
                <span>{k.name}</span>
              </div>
            ))}
          </div>

          <div className="kit-bar">
            <p>
              One relief pack costs <strong>Rs {PACK_COST.toLocaleString("en-US")}</strong>
            </p>
            <Link to="/bank-details" className="btn btn-coral">
              Give a pack <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="alert-strip">
        <div className="alert-strip-inner">
          <h2>Need help, or want to help on the ground?</h2>
          <div className="hero-actions">
            <a href={contactInfo.phoneLink} className="btn btn-dark">
              <FaPhone /> {contactInfo.phone}
            </a>
            <Link to="/get-involved/volunteer" className="btn btn-outline">
              Be a Volunteer
            </Link>
          </div>
        </div>
      </section>

      <section className="block related-block">
        <div className="block-wrap">
          <span className="eyebrow">More welfare projects</span>
          <div className="related">
            <Link to="/welfare/food-project">
              Food Project <FaArrowRight />
            </Link>
            <Link to="/welfare/water-project">
              Water Project <FaArrowRight />
            </Link>
            <Link to="/welfare/qurbani">
              Qurbani <FaArrowRight />
            </Link>
            <Link to="/welfare/education">
              Education <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}