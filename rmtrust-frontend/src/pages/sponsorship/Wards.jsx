// src/pages/sponsorship/Wards.jsx
// Wards page: hero, ward tabs, clickable bed map, live summary of the selected beds.

import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaBed, FaXmark } from "react-icons/fa6";

// TODO: confirm the real cost to sponsor one bed (Rs per month)
const BED_COST = 15000;

// Wards. "beds" = total beds, "taken" = bed numbers that are already sponsored.
// TODO: replace with the trust's real wards and numbers.
const wards = [
  { id: "thal", name: "Thalassemia Ward", beds: 24, taken: [1, 2, 3, 5, 8, 9, 12, 13, 14, 17, 20] },
  { id: "surgical", name: "Surgical Ward", beds: 18, taken: [1, 4, 5, 10] },
  { id: "children", name: "Children's Ward", beds: 20, taken: [2, 3, 7, 8, 9, 15] },
  { id: "emergency", name: "Emergency Ward", beds: 12, taken: [1, 6] },
];

export default function Wards() {
  const [activeWard, setActiveWard] = useState(0); // index of the selected ward tab
  const [selected, setSelected] = useState([]);    // chosen beds, e.g. ["thal-4", "thal-6"]

  const ward = wards[activeWard];

  // Add or remove a bed from the selection
  const toggleBed = (bedKey) => {
    setSelected((list) =>
      list.includes(bedKey) ? list.filter((b) => b !== bedKey) : [...list, bedKey]
    );
  };

  // Count of beds still available in a ward (used on the tabs)
  const available = (w) => w.beds - w.taken.length;

  const total = selected.length * BED_COST;

  return (
    <>
      {/* ===== Hero ===== */}
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Sponsorship / Wards</span>
          <h1 className="display">Sponsor a bed. Give someone a place to heal.</h1>
          <p>
            Pick a ward, choose the beds you want to sponsor, and keep a patient
            comfortable and cared for, free of cost.
          </p>
        </div>
      </header>

      {/* ===== Bed map ===== */}
      <section className="block">
        <div className="block-wrap">
          <span className="eyebrow">Choose your beds</span>
          <h2 className="block-title">Select a ward, then tap a bed.</h2>

          {/* Ward tabs */}
          <div className="ward-tabs" role="tablist" aria-label="Wards">
            {wards.map((w, i) => (
              <button
                key={w.id}
                role="tab"
                aria-selected={activeWard === i}
                className={`ward-tab ${activeWard === i ? "active" : ""}`}
                onClick={() => setActiveWard(i)}
              >
                {w.name}
                <span>{available(w)} free</span>
              </button>
            ))}
          </div>

          <div className="ward-layout">
            {/* Left: legend + beds */}
            <div className="ward-map">
              {/* Legend */}
              <div className="ward-legend">
                <span><i className="dot dot-free" /> Available</span>
                <span><i className="dot dot-chosen" /> Your selection</span>
                <span><i className="dot dot-taken" /> Sponsored</span>
              </div>

              {/* Beds (key=ward.id replays the fade-in when the ward changes) */}
              <div className="bed-grid" key={ward.id}>
                {Array.from({ length: ward.beds }, (_, i) => {
                  const number = i + 1;
                  const key = `${ward.id}-${number}`;
                  const isTaken = ward.taken.includes(number);
                  const isChosen = selected.includes(key);

                  return (
                    <button
                      key={key}
                      className={`bed ${isTaken ? "taken" : ""} ${isChosen ? "chosen" : ""}`}
                      disabled={isTaken}
                      aria-pressed={isChosen}
                      aria-label={`Bed ${number}${isTaken ? ", already sponsored" : ""}`}
                      onClick={() => toggleBed(key)}
                    >
                      <FaBed />
                      <span>{number}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: summary (stays in view while scrolling) */}
            <aside className="ward-summary">
              <h3>Your sponsorship</h3>

              {selected.length === 0 ? (
                <p className="ward-empty">No beds selected yet. Tap a free bed to begin.</p>
              ) : (
                <>
                  {/* Chosen beds as removable chips */}
                  <div className="ward-chips">
                    {selected.map((key) => {
                      const [wardId, number] = key.split("-");
                      const wardName = wards.find((w) => w.id === wardId).name;
                      return (
                        <button key={key} onClick={() => toggleBed(key)} aria-label={`Remove bed ${number}`}>
                          {wardName.split(" ")[0]} · Bed {number} <FaXmark />
                        </button>
                      );
                    })}
                  </div>

                  <div className="ward-total">
                    <span>
                      {selected.length} bed{selected.length === 1 ? "" : "s"} × Rs{" "}
                      {BED_COST.toLocaleString("en-US")}
                    </span>
                    <strong>Rs {total.toLocaleString("en-US")}</strong>
                  </div>

                  <Link to="/bank-details" className="btn btn-coral">
                    Sponsor now <FaArrowRight />
                  </Link>
                  <button className="ward-clear" onClick={() => setSelected([])}>
                    Clear selection
                  </button>
                </>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* ===== Other sponsorship pages ===== */}
      <section className="block related-block">
        <div className="block-wrap">
          <span className="eyebrow">More ways to sponsor</span>
          <div className="related">
            <Link to="/sponsorship/machinery">
              Machinery <FaArrowRight />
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