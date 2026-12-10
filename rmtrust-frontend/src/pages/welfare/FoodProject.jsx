// src/pages/welfare/FoodProject.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBasketShopping,
  FaFire,
  FaUtensils,
  FaHandHoldingHeart,
} from "react-icons/fa6";

const MEAL_COST = 100;
const presets = [10, 50, 100, 500];

const journey = [
  {
    icon: <FaBasketShopping />,
    title: "Collect",
    text: "Groceries and supplies are bought and collected from donations.",
  },
  {
    icon: <FaFire />,
    title: "Cook",
    text: "Fresh meals are cooked every day in a clean, supervised kitchen.",
  },
  {
    icon: <FaUtensils />,
    title: "Serve",
    text: "Meals are served at the dastarkhwan to patients, families and people in need.",
  },
  {
    icon: <FaHandHoldingHeart />,
    title: "Repeat",
    text: "The next day, we do it all again, because hunger does not take a day off.",
  },
];

export default function FoodProject() {
  const [meals, setMeals] = useState(100);
  const total = meals * MEAL_COST;

  return (
    <>
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Welfare Services / Food Project</span>
          <h1 className="display">No one should sleep hungry.</h1>
          <p>
            Free, fresh meals for patients, their families and anyone who walks
            in hungry.
          </p>
          <div className="hero-actions">
            <Link to="/bank-details" className="btn btn-coral">
              Sponsor a meal <FaArrowRight />
            </Link>
          </div>
        </div>
      </header>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((n) => (
            <span key={n}>
              Free meals ✦ Every day ✦ For every family ✦ Dastarkhwan ✦ Free meals ✦
              Every day ✦ For every family ✦ Dastarkhwan ✦
            </span>
          ))}
        </div>
      </div>

      <section className="block">
        <div className="block-wrap big-number-grid">
          <div>
            <strong className="big-number">285,600</strong>
            <span className="big-number-label">meals served so far</span>
          </div>
          <div>
            <h2>Hunger is one of the first things that makes illness harder.</h2>
            <p>
              Families travel far for treatment and often cannot afford a
              proper meal while they wait. The food project makes sure no one
              has to choose between a meal and a medicine.
            </p>
          </div>
        </div>
      </section>

      <section className="journey-dark">
        <div className="block-wrap">
          <span className="eyebrow">Behind every plate</span>
          <h2 className="block-title">How a meal reaches a plate.</h2>

          <div className="journey-grid">
            {journey.map((j, i) => (
              <div key={j.title} className="journey-step">
                <span className="journey-icon">{j.icon}</span>
                <span className="journey-num">0{i + 1}</span>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="block-wrap calc">
          <div className="calc-left">
            <span className="eyebrow">Meal calculator</span>
            <h2 className="block-title">What will your gift serve?</h2>

            <label className="calc-label" htmlFor="meals">
              Number of meals
            </label>
            <input
              id="meals"
              className="calc-slider"
              type="range"
              min="10"
              max="1000"
              step="10"
              value={meals}
              onChange={(e) => setMeals(Number(e.target.value))}
            />

            <div className="calc-presets">
              {presets.map((p) => (
                <button
                  key={p}
                  className={meals === p ? "active" : ""}
                  onClick={() => setMeals(p)}
                >
                  {p} meals
                </button>
              ))}
            </div>
          </div>

          <div className="calc-result">
            <span className="calc-small">Your donation</span>
            <strong>Rs {total.toLocaleString("en-US")}</strong>
            <p>
              serves <b>{meals.toLocaleString("en-US")}</b> free meals
            </p>
            <Link to="/bank-details" className="btn btn-dark">
              Donate now <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="block related-block">
        <div className="block-wrap">
          <span className="eyebrow">More welfare projects</span>
          <div className="related">
            <Link to="/welfare/water-project">
              Water Project <FaArrowRight />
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