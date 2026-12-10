// src/pages/health/Thalassemia.jsx
// Thalassemia page: statement hero, big numbers, explainer, free services list,
// donate band and links to the other conditions.

import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaDroplet,
  FaPills,
  FaFlask,
  FaUserDoctor,
} from "react-icons/fa6";

// TODO: confirm the real numbers with the client (these come from the Impact counters)
const stats = [
  { value: "18,450", label: "Children in thalassemia care" },
  { value: "64,320", label: "Blood transfusions given" },
  { value: "100%", label: "Free of cost for every family" },
];

// TODO: replace with the real list of services
const services = [
  {
    num: "01",
    title: "Blood transfusions",
    text: "Regular, safe transfusions for children who need them to stay healthy.",
    icon: <FaDroplet />,
  },
  {
    num: "02",
    title: "Medicines",
    text: "The medicines that go with long-term treatment, given without charge.",
    icon: <FaPills />,
  },
  {
    num: "03",
    title: "Testing",
    text: "Blood tests and laboratory checks, so every child is monitored closely.",
    icon: <FaFlask />,
  },
  {
    num: "04",
    title: "Doctor care",
    text: "Consultations and follow-up visits with our medical team.",
    icon: <FaUserDoctor />,
  },
];

export default function Thalassemia() {
  return (
    <>
      {/* ===== Hero ===== */}
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Health Services / Thalassemia</span>
          <h1 className="display">Every child deserves a tomorrow.</h1>
          <p>
            Free blood transfusions, medicines and testing for children living
            with thalassemia.
          </p>

          <div className="hero-actions">
            <Link to="/bank-details" className="btn btn-coral">
              Donate Now <FaArrowRight />
            </Link>
            <Link to="/get-involved/blood-donor" className="btn btn-outline">
              Be a Blood Donor
            </Link>
          </div>
        </div>
      </header>

      {/* ===== Big numbers strip (gold) ===== */}
      <section className="stat-strip">
        <div className="stat-strip-inner">
          {stats.map((s) => (
            <div key={s.label} className="stat-item">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Explainer: sticky heading on the left, text on the right ===== */}
      <section className="block">
        <div className="block-wrap explain-grid">
          <div className="explain-head">
            <span className="eyebrow">Understanding the condition</span>
            <h2>What is thalassemia?</h2>
          </div>

          {/* TODO: replace with text approved by the trust's doctors */}
          <div className="explain-text">
            <p>
              Thalassemia is an inherited blood disorder. The body makes less
              haemoglobin than it should, so the blood cannot carry enough
              oxygen.
            </p>
            <p>
              Many children with thalassemia need regular blood transfusions
              throughout their lives to stay healthy. Each transfusion needs
              safe blood, testing, medicines and a trained team.
            </p>
            <p>
              For most families that cost is out of reach. That is why the trust
              provides this care free, funded by Zakat, Sadaqah and donations.
            </p>
          </div>
        </div>
      </section>

      {/* ===== What we provide: numbered rows ===== */}
      <section className="block block-white">
        <div className="block-wrap">
          <span className="eyebrow">What we provide</span>
          <h2 className="block-title">Everything a family needs, at no cost.</h2>

          <div className="service-list">
            {services.map((s) => (
              <div key={s.num} className="service-row">
                <span className="service-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.icon}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Donate band ===== */}
      <section className="cta-band">
        <div className="cta-inner">
          <h2>Your Zakat keeps the transfusions going.</h2>
          <div className="hero-actions">
            <Link to="/bank-details" className="btn btn-coral">
              Donate Now <FaArrowRight />
            </Link>
            <Link to="/get-involved/volunteer" className="btn btn-outline">
              Be a Volunteer
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Links to the other conditions ===== */}
      <section className="block related-block">
        <div className="block-wrap">
          <span className="eyebrow">Also treated here</span>
          <div className="related">
            <Link to="/health/hemophilia">
              Hemophilia <FaArrowRight />
            </Link>
            <Link to="/health/blood-disorders">
              Blood Disorders <FaArrowRight />
            </Link>
            <Link to="/health/departments">
              Departments <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}