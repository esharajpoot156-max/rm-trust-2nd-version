// src/pages/getinvolved/FinancialDonor.jsx
// Be a Financial Donor page: hero, donation builder (type + amount + impact),
// and a 3-step guide to finish the bank transfer.

import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaEnvelope } from "react-icons/fa6";
import { contactInfo } from "../../data/navData";

// Types of gift. TODO: have the trust confirm the wording of each type.
const types = [
  {
    id: "zakat",
    name: "Zakat",
    text: "Your obligatory Zakat, given to patients who qualify. Zakat-eligible accounts are marked on the Bank Details page.",
  },
  {
    id: "sadaqah",
    name: "Sadaqah",
    text: "Voluntary charity that keeps free transfusions, medicines and meals going.",
  },
  {
    id: "general",
    name: "General donation",
    text: "A flexible gift the trust uses where the need is greatest.",
  },
  {
    id: "monthly",
    name: "Monthly pledge",
    text: "A small amount every month, so patients can count on regular care.",
  },
];

// Quick amounts (Rs)
const presets = [1000, 5000, 10000, 25000];

// What an amount could provide. "per" = Rs needed for ONE of the item.
// TODO: replace with the trust's real costs.
const impact = [
  { label: "free meals", per: 100 },
  { label: "blood tests", per: 500 },
  { label: "relief packs", per: 5000 },
];

// Minimum gift (Rs) for the custom amount field
const MIN_AMOUNT = 100;

// How to finish the gift
const steps = [
  { num: "01", title: "Decide", text: "Choose your type of gift and your amount above." },
  { num: "02", title: "Transfer", text: "Send it to any trust account listed on the Bank Details page." },
  { num: "03", title: "Share the receipt", text: "Email us the receipt so we can thank you and record your gift." },
];

export default function FinancialDonor() {
  const [type, setType] = useState("zakat");     // id of the selected gift type
  const [amount, setAmount] = useState(5000);    // chosen amount (Rs)
  const [custom, setCustom] = useState("");      // text typed in the custom field

  const selectedType = types.find((t) => t.id === type);

  // Choose a preset: also clears the custom field
  const choosePreset = (value) => {
    setAmount(value);
    setCustom("");
  };

  // Typing a custom amount: keep digits only
  const handleCustom = (e) => {
    const digits = e.target.value.replace(/\D/g, "");
    setCustom(digits);
    setAmount(digits ? Number(digits) : 0);
  };

  const validAmount = amount >= MIN_AMOUNT;

  return (
    <>
      {/* ===== Hero ===== */}
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Get Involved / Be a Financial Donor</span>
          <h1 className="display">Your Zakat gives them breath.</h1>
          <p>
            Zakat, Sadaqah and donations fund free transfusions, medicines and
            testing for patients who could never afford them.
          </p>
        </div>
      </header>

      {/* ===== Donation builder ===== */}
      <section className="block">
        <div className="block-wrap give-grid">
          {/* Left: choices */}
          <div>
            <span className="eyebrow">Build your gift</span>
            <h2 className="block-title">How would you like to give?</h2>

            {/* Gift type */}
            <div className="type-list" role="radiogroup" aria-label="Type of gift">
              {types.map((t) => (
                <button
                  key={t.id}
                  role="radio"
                  aria-checked={type === t.id}
                  className={`type-btn ${type === t.id ? "active" : ""}`}
                  onClick={() => setType(t.id)}
                >
                  {t.name}
                </button>
              ))}
            </div>
            <p className="type-note">{selectedType.text}</p>

            {/* Amount */}
            <p className="give-label">Choose an amount</p>
            <div className="give-presets">
              {presets.map((p) => (
                <button
                  key={p}
                  className={amount === p && !custom ? "active" : ""}
                  onClick={() => choosePreset(p)}
                >
                  Rs {p.toLocaleString("en-US")}
                </button>
              ))}
            </div>

            <label className="give-label" htmlFor="custom">
              Or enter your own amount
            </label>
            <div className="give-custom">
              <span>Rs</span>
              <input
                id="custom"
                type="text"
                inputMode="numeric"
                placeholder="Enter amount"
                value={custom}
                onChange={handleCustom}
              />
            </div>
            {custom && !validAmount && (
              <span className="field-error">
                Please enter at least Rs {MIN_AMOUNT.toLocaleString("en-US")}.
              </span>
            )}
          </div>

          {/* Right: summary + impact (stays in view while scrolling) */}
          <aside className="give-summary">
            <span className="give-small">Your gift</span>
            <strong className="give-amount">
              Rs {validAmount ? amount.toLocaleString("en-US") : "0"}
            </strong>
            <span className="give-type">
              {selectedType.name}
              {type === "monthly" ? " · every month" : ""}
            </span>

            {/* What this could provide */}
            <ul className="give-impact">
              {impact.map((i) => {
                const count = validAmount ? Math.floor(amount / i.per) : 0;
                return (
                  <li key={i.label}>
                    <strong>{count.toLocaleString("en-US")}</strong>
                    <span>{i.label}</span>
                  </li>
                );
              })}
            </ul>
            <p className="give-hint">Examples of what this amount could provide.</p>

            {/* Disabled-looking until the amount is valid */}
            <Link
              to="/bank-details"
              className={`btn btn-dark ${validAmount ? "" : "disabled"}`}
              aria-disabled={!validAmount}
              onClick={(e) => !validAmount && e.preventDefault()}
            >
              Go to bank details <FaArrowRight />
            </Link>
          </aside>
        </div>
      </section>

      {/* ===== How to finish the gift ===== */}
      <section className="flow-dark">
        <div className="block-wrap">
          <span className="eyebrow">How it works</span>
          <h2 className="block-title">Three steps to give.</h2>

          <div className="flow-row">
            {steps.map((s, i) => (
              <div key={s.num} className="flow-item">
                <span className="flow-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {i < steps.length - 1 && <FaArrowRight className="flow-arrow" />}
              </div>
            ))}
          </div>

          <div className="hero-actions">
            <Link to="/bank-details" className="btn btn-coral">
              View bank details <FaArrowRight />
            </Link>
            <a href={`mailto:${contactInfo.email}`} className="btn btn-outline">
              <FaEnvelope /> {contactInfo.email}
            </a>
          </div>
        </div>
      </section>

      {/* ===== Other ways to get involved ===== */}
      <section className="block related-block">
        <div className="block-wrap">
          <span className="eyebrow">More ways to help</span>
          <div className="related">
            <Link to="/get-involved/blood-donor">
              Be a Blood Donor <FaArrowRight />
            </Link>
            <Link to="/get-involved/volunteer">
              Be a Volunteer <FaArrowRight />
            </Link>
            <Link to="/sponsorship/machinery">
              Sponsor a machine <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}