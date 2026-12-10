// src/pages/health/Departments.jsx
// Departments page: hero, filter chips (category) and a grid of department cards.

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaDroplet,
  FaBandage,
  FaRibbon,
  FaBaby,
  FaTooth,
  FaEye,
  FaPersonWalking,
  FaFlask,
  FaHeartPulse,
  FaBed,
  FaTruckMedical,
  FaPhone,
} from "react-icons/fa6";
import { contactInfo } from "../../data/navData";

// Category filters shown as chips
const categories = ["All", "Blood care", "Specialist clinics", "Diagnostics", "Surgery & critical care"];

// All departments. "to" = page it links to (null = no separate page yet).
// TODO: confirm the department list and replace the descriptions with real text.
const departments = [
  {
    name: "Thalassemia",
    category: "Blood care",
    icon: <FaDroplet />,
    text: "Free transfusions, medicines and testing for children with thalassemia.",
    to: "/health/thalassemia",
  },
  {
    name: "Hemophilia",
    category: "Blood care",
    icon: <FaBandage />,
    text: "Clotting factor support and care for patients who bleed easily.",
    to: "/health/hemophilia",
  },
  {
    name: "Blood Cancer",
    category: "Blood care",
    icon: <FaRibbon />,
    text: "Treatment support for patients fighting blood cancer.",
    to: "/programs",
  },
  {
    name: "Gynae",
    category: "Specialist clinics",
    icon: <FaBaby />,
    text: "Women's health and maternity care for mothers who cannot afford it.",
    to: null,
  },
  {
    name: "Dental",
    category: "Specialist clinics",
    icon: <FaTooth />,
    text: "Dental check-ups and treatment for patients and families.",
    to: null,
  },
  {
    name: "Eye",
    category: "Specialist clinics",
    icon: <FaEye />,
    text: "Eye examinations and treatment, free of cost.",
    to: null,
  },
  {
    name: "Physiotherapy",
    category: "Specialist clinics",
    icon: <FaPersonWalking />,
    text: "Therapy that helps patients move, recover and live more comfortably.",
    to: null,
  },
  {
    name: "Laboratory",
    category: "Diagnostics",
    icon: <FaFlask />,
    text: "Blood tests and screening that guide every patient's treatment.",
    to: null,
  },
  {
    name: "Surgical Tower",
    category: "Surgery & critical care",
    icon: <FaBed />,
    text: "Our new multi-storey building for surgery and specialised care.",
    to: "/health/surgical-tower",
  },
  {
    name: "ICU & NICU",
    category: "Surgery & critical care",
    icon: <FaHeartPulse />,
    text: "Intensive care for adults and newborns who need constant monitoring.",
    to: "/health/surgical-tower",
  },
  {
    name: "Emergency",
    category: "Surgery & critical care",
    icon: <FaTruckMedical />,
    text: "Emergency care for critical patients, around the clock.",
    to: "/health/surgical-tower",
  },
];

export default function Departments() {
  const [filter, setFilter] = useState("All"); // selected category chip

  // Show only the departments of the selected category
  const visible =
    filter === "All"
      ? departments
      : departments.filter((d) => d.category === filter);

  return (
    <>
      {/* ===== Hero ===== */}
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Health Services / Departments</span>
          <h1 className="display">Every department. One mission.</h1>
          <p>
            From blood care to surgery, every service at the trust is free of
            cost for the patients who need it.
          </p>
        </div>
      </header>

      {/* ===== Filter chips + department grid ===== */}
      <section className="block">
        <div className="block-wrap">
          {/* Chips */}
          <div className="dept-filters" role="tablist" aria-label="Department categories">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                className={`dept-chip ${filter === c ? "active" : ""}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Result count */}
          <p className="dept-count">
            Showing <strong>{visible.length}</strong> department
            {visible.length === 1 ? "" : "s"}
          </p>

          {/* Cards (key={filter} replays the fade-in animation on every change) */}
          <div className="dept-grid" key={filter}>
            {visible.map((d, i) => {
              // Same content for linked and non-linked cards
              const content = (
                <>
                  <span className="dept-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="dept-icon">{d.icon}</span>
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                  <span className="dept-cat">{d.category}</span>
                  {d.to && <FaArrowRight className="dept-arrow" />}
                </>
              );

              return d.to ? (
                <Link key={d.name} to={d.to} className="dept-card">
                  {content}
                </Link>
              ) : (
                <div key={d.name} className="dept-card plain">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Contact band ===== */}
      <section className="dept-contact">
        <div className="dept-contact-inner">
          <h2>Not sure which department you need?</h2>
          <div className="dept-contact-side">
            <p>Call us and our team will guide you.</p>
            <a href={contactInfo.phoneLink} className="btn btn-dark">
              <FaPhone /> {contactInfo.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}