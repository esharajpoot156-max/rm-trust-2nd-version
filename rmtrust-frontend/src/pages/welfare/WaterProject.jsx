// src/pages/welfare/WaterProject.jsx
// Water Project page: wave hero, three principles, "ways to give water" picker, where it goes.

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaFilter,
  FaFaucetDrip,
  FaGlassWater,
  FaHospital,
  FaPeopleGroup,
  FaBowlFood,
} from "react-icons/fa6";

// Three principles shown as big words
const principles = [
  { word: "Clean", text: "Filtered, safe water that protects patients from waterborne illness." },
  { word: "Free", text: "No one pays for a glass of water at any trust facility." },
  { word: "Close", text: "Water points placed where people actually wait, stay and gather." },
];

// Ways to give. TODO: replace the names and costs with the trust's real water projects.
const options = [
  {
    id: "cooler",
    icon: <FaGlassWater />,
    name: "A water cooler",
    text: "Cool, filtered drinking water for a ward or waiting area.",
    cost: 25000, // TODO real cost (Rs)
  },
  {
    id: "filter",
    icon: <FaFilter />,
    name: "A filtration plant",
    text: "A filtration unit that serves a whole facility, day after day.",
    cost: 150000, // TODO real cost (Rs)
  },
  {
    id: "pump",
    icon: <FaFaucetDrip />,
    name: "A community water point",
    text: "A hand pump or tap for families in a community without safe water.",
    cost: 60000, // TODO real cost (Rs)
  },
];

// Where the water goes. TODO: replace with the real places.
const places = [
  { icon: <FaHospital />, title: "Wards and waiting areas", text: "Patients and families drink safe water while they wait for treatment." },
  { icon: <FaBowlFood />, title: "The kitchen", text: "Every meal at the dastarkhwan is cooked with clean water." },
  { icon: <FaPeopleGroup />, title: "Nearby communities", text: "Families without a safe source can fill up at our water points." },
];

export default function WaterProject() {
  const [selected, setSelected] = useState(0); // index of the chosen option

  const choice = options[selected];

  return (
    <>
      {/* ===== Hero with a wave edge ===== */}
      <header className="water-hero">
        <div className="water-hero-inner">
          <span className="eyebrow">Welfare Services / Water Project</span>
          <h1 className="display">Clean water is the first medicine.</h1>
          <p>
            Safe drinking water for patients, families and communities, given
            free of cost.
          </p>
          <div className="hero-actions">
            <Link to="/bank-details" className="btn btn-coral">
              Give water <FaArrowRight />
            </Link>
          </div>
        </div>

        {/* Wave shape (the fill matches the page background below it) */}
        <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,40 C240,100 480,0 720,40 C960,80 1200,10 1440,50 L1440,90 L0,90 Z" />
        </svg>
      </header>

      {/* ===== Three principles ===== */}
      <section className="block principle-block">
        <div className="block-wrap principle-grid">
          {principles.map((p) => (
            <div key={p.word} className="principle">
              <h2>{p.word}.</h2>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Ways to give water (picker) ===== */}
      <section className="pick-dark">
        <div className="block-wrap">
          <span className="eyebrow">Ways to give</span>
          <h2 className="block-title">Choose the water you want to give.</h2>

          <div className="pick-list" role="radiogroup" aria-label="Water project options">
            {options.map((o, i) => (
              <button
                key={o.id}
                role="radio"
                aria-checked={selected === i}
                className={`pick-card ${selected === i ? "active" : ""}`}
                onClick={() => setSelected(i)}
              >
                <span className="pick-icon">{o.icon}</span>
                <span className="pick-body">
                  <strong>{o.name}</strong>
                  <span>{o.text}</span>
                </span>
                <span className="pick-cost">Rs {o.cost.toLocaleString("en-US")}</span>
                <span className="pick-check">{selected === i && <FaCheck />}</span>
              </button>
            ))}
          </div>

          {/* Summary bar */}
          <div className="pick-summary">
            <p>
              You are giving <b>{choice.name.toLowerCase()}</b> for{" "}
              <b>Rs {choice.cost.toLocaleString("en-US")}</b>
            </p>
            <Link to="/bank-details" className="btn btn-coral">
              Donate now <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Where the water goes ===== */}
      <section className="block">
        <div className="block-wrap">
          <span className="eyebrow">Where the water goes</span>
          <h2 className="block-title">Every drop has a place.</h2>

          <div className="place-list">
            {places.map((p) => (
              <div key={p.title} className="place-row">
                <span className="place-icon">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Other welfare projects ===== */}
      <section className="block related-block">
        <div className="block-wrap">
          <span className="eyebrow">More welfare projects</span>
          <div className="related">
            <Link to="/welfare/food-project">
              Food Project <FaArrowRight />
            </Link>
            <Link to="/welfare/qurbani">
              Qurbani <FaArrowRight />
            </Link>
            <Link to="/welfare/disaster">
              Disaster <FaArrowRight />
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