// src/pages/health/Hemophilia.jsx
// Hemophilia page: split hero, signs checklist, 3-step treatment, FAQ accordion.

import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheck, FaPlus, FaMinus } from "react-icons/fa6";

// TODO: have the trust's doctors approve all medical text on this page
const signs = [
  "Bleeding that goes on for a long time after a cut or injury",
  "Large or deep bruises that appear easily",
  "Pain, swelling or tightness in the joints",
  "Frequent or heavy nosebleeds",
  "Bleeding into muscles or joints after a small knock",
];

// How treatment works (3 steps)
const steps = [
  {
    num: "01",
    title: "Diagnosis",
    text: "A blood test finds out whether a clotting factor is missing or low, and how severe the condition is.",
  },
  {
    num: "02",
    title: "Factor replacement",
    text: "The missing clotting factor is given to the patient, so the blood can clot the way it should.",
  },
  {
    num: "03",
    title: "Ongoing care",
    text: "Regular check-ups and guidance for the family on protecting joints and managing everyday life.",
  },
];

// FAQ (question + answer)
const faqs = [
  {
    q: "What is hemophilia?",
    a: "Hemophilia is an inherited bleeding disorder. The blood does not have enough of certain clotting factors, so bleeding takes much longer to stop.",
  },
  {
    q: "Is treatment really free?",
    a: "Yes. The trust provides hemophilia treatment free of cost, funded by Zakat, Sadaqah and donations.",
  },
  {
    q: "Who can receive treatment?",
    a: "Any patient with hemophilia who cannot afford care. TODO: add how to register and which documents are needed.",
  },
  {
    q: "How can I help a patient?",
    a: "You can donate through our bank accounts, give blood, or join us as a volunteer.",
  },
];

export default function Hemophilia() {
  const [open, setOpen] = useState(0); // index of the open FAQ item

  return (
    <>
      {/* ===== Split hero: text on the left, big number on the right ===== */}
      <header className="split-hero">
        <div className="split-hero-text">
          <span className="eyebrow">Health Services / Hemophilia</span>
          <h1 className="display">When bleeding won&apos;t stop, we won&apos;t either.</h1>
          <p>
            Free treatment and clotting factor support for patients living with
            hemophilia.
          </p>
          <div className="hero-actions">
            <Link to="/bank-details" className="btn btn-coral">
              Donate Now <FaArrowRight />
            </Link>
          </div>
        </div>

        <div className="split-hero-panel">
          {/* TODO: confirm this number with the client */}
          <strong>3,260</strong>
          <span>patients receiving free hemophilia care</span>
        </div>
      </header>

      {/* ===== Signs to watch for ===== */}
      <section className="block">
        <div className="block-wrap signs-grid">
          <div>
            <span className="eyebrow">Know the signs</span>
            <h2 className="block-title">What to look out for.</h2>
            <p className="signs-note">
              If bleeding does not stop, go to the nearest hospital emergency
              right away.
            </p>
          </div>

          <ul className="sign-list">
            {signs.map((s) => (
              <li key={s}>
                <span className="sign-check">
                  <FaCheck />
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== How treatment works (dark, 3 cards) ===== */}
      <section className="steps-dark">
        <div className="block-wrap">
          <span className="eyebrow">How treatment works</span>
          <h2 className="block-title">Three steps to safer days.</h2>

          <div className="step-grid">
            {steps.map((s) => (
              <article key={s.num} className="step-card">
                <span className="step-big">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ accordion ===== */}
      <section className="block">
        <div className="block-wrap faq-wrap">
          <div>
            <span className="eyebrow">Questions</span>
            <h2 className="block-title">Common questions.</h2>
          </div>

          <div className="faq-list">
            {faqs.map((f, i) => (
              <div key={f.q} className={`faq-item ${open === i ? "open" : ""}`}>
                <button
                  className="faq-q"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                >
                  {f.q}
                  {open === i ? <FaMinus /> : <FaPlus />}
                </button>
                <p className="faq-a">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Links to the other pages ===== */}
      <section className="block related-block">
        <div className="block-wrap">
          <span className="eyebrow">Also treated here</span>
          <div className="related">
            <Link to="/health/thalassemia">
              Thalassemia <FaArrowRight />
            </Link>
            <Link to="/health/blood-disorders">
              Blood Disorders <FaArrowRight />
            </Link>
            <Link to="/get-involved/blood-donor">
              Be a Blood Donor <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}