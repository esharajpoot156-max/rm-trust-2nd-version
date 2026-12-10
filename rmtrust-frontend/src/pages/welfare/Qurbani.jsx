// src/pages/welfare/Qurbani.jsx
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

const options = [
  {
    id: "goat",
    icon: <FaPaw />,
    name: "Goat / Sheep",
    text: "One full animal.",
    price: 40000,
  },
  {
    id: "cow",
    icon: <FaCow />,
    name: "Cow share",
    text: "One share of a cow.",
    price: 20000,
  },
  {
    id: "camel",
    icon: <FaHorseHead />,
    name: "Camel share",
    text: "One share of a camel.",
    price: 25000,
  },
];

const flow = [
  { num: "01", title: "You book", text: "Choose your Qurbani and tell us the name it is offered for." },
  { num: "02", title: "We perform it", text: "Qurbani is performed on your behalf by our team, in the proper days." },
  { num: "03", title: "Meat reaches families", text: "The meat is distributed to patients, their families and people in need." },
];

export default function Qurbani() {
  const [qty, setQty] = useState({ goat: 0, cow: 0, camel: 0 });
  const [names, setNames] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  const change = (id, delta) => {
    setQty((q) => ({ ...q, [id]: Math.max(0, q[id] + delta) }));
    setDone(false);
    setMessage("");
  };

  const total = options.reduce((sum, o) => sum + o.price * qty[o.id], 0);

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
    setDone(true);
  };

  return (
    <>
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

      <section className="block">
        <div className="block-wrap order-grid">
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

            {message && <p className="order-msg error">{message}</p>}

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
