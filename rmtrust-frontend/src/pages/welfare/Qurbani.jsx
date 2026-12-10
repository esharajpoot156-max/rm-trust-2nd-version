// src/pages/welfare/Qurbani.jsx
// Qurbani page: hero, order panel (quantities + names + live total), 3-step flow.

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaPlus,
  FaMinus,
  FaPaw,
  FaCow,
  FaHorseHead,
  FaCheck,
} from "react-icons/fa6";

// Qurbani options. TODO: replace the prices with the trust's real prices (Rs).
const options = [
  {
    id: "goat",
    icon: <FaPaw />,
    name: "Goat / Sheep",
    text: "One full animal.",
    price: 40000, // TODO real price
  },
  {
    id: "cow",
    icon: <FaCow />,
    name: "Cow share",
    text: "One share of a cow.",
    price: 20000, // TODO real price
  },
  {
    id: "camel",
    icon: <FaHorseHead />,
    name: "Camel share",
    text: "One share of a camel.",
    price: 25000, // TODO real price
  },
];

// From order to plate. TODO: adjust the wording to match the trust's process.
const flow = [
  { num: "01", title: "You book", text: "Choose your Qurbani and tell us the name it is offered for." },
  { num: "02", title: "We perform it", text: "Qurbani is performed on your behalf by our team, in the proper days." },
  { num: "03", title: "Meat reaches families", text: "The meat is distributed to patients, their families and people in need." },
];

export default function Qurbani() {
  // How many of each option the visitor chose, e.g. { goat: 1, cow: 0, camel: 0 }
  const [qty, setQty] = useState({ goat: 0, cow: 0, camel: 0 });
  const [names, setNames] = useState("");    // names the Qurbani is offered for
  const [message, setMessage] = useState(""); // validation / confirmation message
  const [done, setDone] = useState(false);    // true after a successful "booking"

  // Change a quantity (never below 0)
  const change = (id, delta) => {
    setQty((q) => ({ ...q, [id]: Math.max(0, q[id] + delta) }));
    setDone(false);
    setMessage("");
  };

  // Total price of everything chosen
  const total = options.reduce((sum, o) => sum + o.price * qty[o.id], 0);

  // Frontend-only "booking": validate, then show the next step
  const handleBook = () => {
    if (total === 0) {
      setMessage("Please choose at least one Qurbani.");
      return;
    }
    if (!names.trim()) {
      setMessage("Please enter the name(s) the Qurbani is offered for.");
      return;
    }
    setMessage("");
    setDone(true); // later: send this order to the backend
  };

  return (
    <>
      {/* ===== Hero ===== */}
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Welfare Services / Qurbani</span>
          <h1 className="display">Your sacrifice, a family&apos;s Eid.</h1>
          <p>
            Give your Qurbani through the trust and the meat reaches patients,
            their families and people in need.
          </p>
        </div>
      </header>

      {/* ===== Order panel ===== */}
      <section className="block">
        <div className="block-wrap order-grid">
          {/* Left: options with quantity buttons */}
          <div>
            <span className="eyebrow">Book your Qurbani</span>
            <h2 className="block-title">Choose what you give.</h2>

            <div className="order-list">
              {options.map((o) => (
                <div key={o.id} className={`order-row ${qty[o.id] > 0 ? "chosen" : ""}`}>
                  <span className="order-icon">{o.icon}</span>

                  <div className="order-info">
                    <strong>{o.name}</strong>
                    <span>{o.text}</span>
                  </div>

                  <span className="order-price">Rs {o.price.toLocaleString("en-US")}</span>

                  {/* Quantity stepper */}
                  <div className="stepper">
                    <button onClick={() => change(o.id, -1)} aria-label={`Remove one ${o.name}`}>
                      <FaMinus />
                    </button>
                    <span>{qty[o.id]}</span>
                    <button onClick={() => change(o.id, 1)} aria-label={`Add one ${o.name}`}>
                      <FaPlus />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: names + total + book button (stays in view while scrolling) */}
          <aside className="order-summary">
            <label htmlFor="names">Qurbani offered on behalf of</label>
            <textarea
              id="names"
              rows="3"
              placeholder="Enter name(s), one per line"
              value={names}
              onChange={(e) => {
                setNames(e.target.value);
                setMessage("");
              }}
            />

            <div className="order-total">
              <span>Total</span>
              <strong>Rs {total.toLocaleString("en-US")}</strong>
            </div>

            <button className="btn btn-coral order-btn" onClick={handleBook}>
              Book Qurbani <FaArrowRight />
            </button>

            {/* Validation message */}
            {message && <p className="order-msg error">{message}</p>}

            {/* Confirmation + next step */}
            {done && (
              <div className="order-msg success">
                <FaCheck />
                <p>
                  Thank you! Please transfer <b>Rs {total.toLocaleString("en-US")}</b> to
                  any account on the{" "}
                  <Link to="/bank-details">Bank Details</Link> page and share the receipt
                  with us.
                </p>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* ===== From order to plate: 3 steps joined by arrows ===== */}
      <section className="flow-dark">
        <div className="block-wrap">
          <span className="eyebrow">How it works</span>
          <h2 className="block-title">From your order to a family&apos;s table.</h2>

          <div className="flow-row">
            {flow.map((f, i) => (
              <div key={f.num} className="flow-item">
                <span className="flow-num">{f.num}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                {i < flow.length - 1 && <FaArrowRight className="flow-arrow" />}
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
            <Link to="/welfare/water-project">
              Water Project <FaArrowRight />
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