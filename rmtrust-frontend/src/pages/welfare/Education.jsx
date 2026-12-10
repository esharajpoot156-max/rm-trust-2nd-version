// src/pages/welfare/Education.jsx
// Education page: hero with "A+" badge, staircase of steps, sponsorship tiers with
// a monthly / yearly toggle.

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaSchool,
  FaShirt,
  FaBookOpen,
  FaGraduationCap,
} from "react-icons/fa6";

// The path a child follows. Each step is taller than the last (staircase).
// TODO: replace with the trust's real education programme.
const steps = [
  {
    icon: <FaSchool />,
    title: "A place in class",
    text: "Admission and fees covered, so a child can walk through the school gate.",
  },
  {
    icon: <FaShirt />,
    title: "Ready to learn",
    text: "Uniform, shoes and a school bag, so no child feels left out.",
  },
  {
    icon: <FaBookOpen />,
    title: "Books and tools",
    text: "Books, stationery and learning material for the whole year.",
  },
  {
    icon: <FaGraduationCap />,
    title: "A future of their own",
    text: "Support that follows the child through school, towards a career.",
  },
];

// Sponsorship tiers. "monthly" is the cost per month; yearly = monthly x 12.
// TODO: replace the names, what is included and the amounts (Rs) with the real ones.
const tiers = [
  {
    id: "supplies",
    name: "School supplies",
    monthly: 1500,
    includes: ["Books and stationery", "School bag", "Learning material"],
    featured: false,
  },
  {
    id: "fees",
    name: "School fees",
    monthly: 3000,
    includes: ["Monthly school fees", "Books and stationery", "Uniform and shoes"],
    featured: true, // highlighted card
  },
  {
    id: "full",
    name: "Full sponsorship",
    monthly: 5000,
    includes: ["Everything in School fees", "Transport", "Extra tuition support"],
    featured: false,
  },
];

export default function Education() {
  const [period, setPeriod] = useState("monthly"); // "monthly" or "yearly"

  // Price shown on a tier card for the selected period
  const priceFor = (tier) =>
    period === "monthly" ? tier.monthly : tier.monthly * 12;

  return (
    <>
      {/* ===== Hero: text + giant "A+" badge ===== */}
      <header className="edu-hero">
        <div className="edu-hero-inner">
          <div>
            <span className="eyebrow">Welfare Services / Education</span>
            <h1 className="display">Give a child a seat in class.</h1>
            <p>
              Education is the most lasting gift. Help a child go to school,
              stay in school and build a future of their own.
            </p>
            <div className="hero-actions">
              <Link to="/bank-details" className="btn btn-coral">
                Sponsor a child <FaArrowRight />
              </Link>
            </div>
          </div>

          {/* Giant badge */}
          <div className="grade-badge" aria-hidden="true">
            A<span>+</span>
          </div>
        </div>
      </header>

      {/* ===== Staircase: four steps, each taller than the last ===== */}
      <section className="block">
        <div className="block-wrap">
          <span className="eyebrow">The path</span>
          <h2 className="block-title">One step at a time, upward.</h2>

          <div className="stairs">
            {steps.map((s, i) => (
              <div key={s.title} className={`stair stair-${i + 1}`}>
                <span className="stair-icon">{s.icon}</span>
                <span className="stair-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Sponsorship tiers ===== */}
      <section className="tier-dark">
        <div className="block-wrap">
          <span className="eyebrow">Sponsor a child</span>
          <h2 className="block-title">Choose how you want to help.</h2>

          {/* Monthly / Yearly toggle */}
          <div className="period-toggle" role="tablist" aria-label="Payment period">
            {["monthly", "yearly"].map((p) => (
              <button
                key={p}
                role="tab"
                aria-selected={period === p}
                className={period === p ? "active" : ""}
                onClick={() => setPeriod(p)}
              >
                {p === "monthly" ? "Monthly" : "Yearly"}
              </button>
            ))}
          </div>

          <div className="tier-grid">
            {tiers.map((t) => (
              <article key={t.id} className={`tier-card ${t.featured ? "featured" : ""}`}>
                {t.featured && <span className="tier-flag">Most chosen</span>}

                <h3>{t.name}</h3>

                <p className="tier-price">
                  <strong>Rs {priceFor(t).toLocaleString("en-US")}</strong>
                  <span>/ {period === "monthly" ? "month" : "year"}</span>
                </p>

                <ul>
                  {t.includes.map((item) => (
                    <li key={item}>
                      <FaCheck /> {item}
                    </li>
                  ))}
                </ul>

                <Link to="/bank-details" className="btn btn-coral">
                  Sponsor <FaArrowRight />
                </Link>
              </article>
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
            <Link to="/welfare/water-project">
              Water Project <FaArrowRight />
            </Link>
            <Link to="/welfare/qurbani">
              Qurbani <FaArrowRight />
            </Link>
            <Link to="/welfare/disaster">
              Disaster <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}