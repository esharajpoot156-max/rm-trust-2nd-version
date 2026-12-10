// src/pages/sponsorship/Machinery.jsx
// Machinery page: hero, machine catalogue with funding progress, live dedication plaque.

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaMicroscope,
  FaXRay,
  FaHeartPulse,
  FaDroplet,
} from "react-icons/fa6";

// Machines that can be sponsored.
// TODO: replace the names, target and raised amounts (Rs) with the trust's real equipment.
const machines = [
  {
    id: "analyzer",
    icon: <FaMicroscope />,
    name: "Blood analyzer",
    text: "Runs the blood tests that guide every patient's treatment.",
    target: 1500000,
    raised: 900000,
  },
  {
    id: "xray",
    icon: <FaXRay />,
    name: "X-ray machine",
    text: "Quick, clear imaging for diagnosis in the hospital.",
    target: 2500000,
    raised: 600000,
  },
  {
    id: "monitor",
    icon: <FaHeartPulse />,
    name: "Patient monitors",
    text: "Constant monitoring of heartbeat and oxygen for critical patients.",
    target: 800000,
    raised: 650000,
  },
  {
    id: "apheresis",
    icon: <FaDroplet />,
    name: "Blood separator",
    text: "Separates blood components so patients get exactly what they need.",
    target: 4000000,
    raised: 1200000,
  },
];

export default function Machinery() {
  const [selected, setSelected] = useState(0);   // index of the machine being sponsored
  const [dedication, setDedication] = useState(""); // name typed for the plaque

  const machine = machines[selected];

  // Percentage funded for a machine (0 to 100)
  const percent = (m) => Math.min(100, Math.round((m.raised / m.target) * 100));

  return (
    <>
      {/* ===== Hero ===== */}
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Sponsorship / Machinery</span>
          <h1 className="display">Put your name on a machine that saves lives.</h1>
          <p>
            Sponsor the equipment our doctors use every day. Your gift works for
            every patient who comes after.
          </p>
        </div>
      </header>

      {/* ===== Machine catalogue ===== */}
      <section className="block">
        <div className="block-wrap">
          <span className="eyebrow">Choose a machine</span>
          <h2 className="block-title">Equipment waiting for a sponsor.</h2>

          <div className="machine-grid">
            {machines.map((m, i) => (
              <button
                key={m.id}
                className={`machine-card ${selected === i ? "active" : ""}`}
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
              >
                <span className="machine-icon">{m.icon}</span>
                <h3>{m.name}</h3>
                <p>{m.text}</p>

                {/* Funding progress bar */}
                <div className="machine-bar" aria-hidden="true">
                  <span style={{ width: `${percent(m)}%` }} />
                </div>
                <div className="machine-figures">
                  <span>{percent(m)}% funded</span>
                  <strong>Rs {m.target.toLocaleString("en-US")}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Dedication plaque (live preview) ===== */}
      <section className="plaque-dark">
        <div className="block-wrap plaque-grid">
          {/* Left: the form */}
          <div>
            <span className="eyebrow">Your name, on the machine</span>
            <h2 className="block-title">Dedicate your gift.</h2>

            <label className="plaque-label" htmlFor="dedication">
              Name for the plaque
            </label>
            <input
              id="dedication"
              className="plaque-input"
              type="text"
              maxLength="40"
              placeholder="Your name, or a loved one's name"
              value={dedication}
              onChange={(e) => setDedication(e.target.value)}
            />

            <p className="plaque-note">
              Sponsoring: <b>{machine.name}</b>
            </p>

            <div className="hero-actions">
              <Link to="/bank-details" className="btn btn-coral">
                Sponsor this machine <FaArrowRight />
              </Link>
            </div>
          </div>

          {/* Right: the plaque preview */}
          <div className="plaque" aria-label="Plaque preview">
            <span className="plaque-small">Donated in the name of</span>
            <strong className="plaque-name">
              {dedication.trim() || "Your name here"}
            </strong>
            <span className="plaque-rule" />
            <span className="plaque-machine">{machine.name}</span>
            <span className="plaque-small">Riaz Mansoor Trust</span>
          </div>
        </div>
      </section>

      {/* ===== Other sponsorship pages ===== */}
      <section className="block related-block">
        <div className="block-wrap">
          <span className="eyebrow">More ways to sponsor</span>
          <div className="related">
            <Link to="/sponsorship/wards">
              Wards <FaArrowRight />
            </Link>
            <Link to="/sponsorship/room">
              Room <FaArrowRight />
            </Link>
            <Link to="/health/surgical-tower">
              Surgical Tower <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}