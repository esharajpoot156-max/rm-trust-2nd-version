// src/pages/getinvolved/Volunteer.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaHospital,
  FaUtensils,
  FaDroplet,
  FaHandHoldingDollar,
  FaCamera,
  FaUserDoctor,
} from "react-icons/fa6";

const roles = [
  { id: "hospital", icon: <FaHospital />, name: "Hospital support", text: "Guide patients and families, and help at the front desk and wards." },
  { id: "food", icon: <FaUtensils />, name: "Food and dastarkhwan", text: "Help cook, pack and serve free meals." },
  { id: "blood", icon: <FaDroplet />, name: "Blood drives", text: "Help organise donation camps and look after donors." },
  { id: "camps", icon: <FaUserDoctor />, name: "Medical camps", text: "Support our team at free medical camps in the community." },
  { id: "fundraise", icon: <FaHandHoldingDollar />, name: "Fundraising and events", text: "Plan events and spread the word about the trust's work." },
  { id: "media", icon: <FaCamera />, name: "Photos, video and social", text: "Share the trust's stories through photos, video and social media." },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const slots = ["Morning", "Afternoon", "Evening"];

const emptyForm = { name: "", phone: "", email: "", city: "", message: "", agree: false, website: "" };

export default function Volunteer() {
  const [chosenRoles, setChosenRoles] = useState([]);
  const [free, setFree] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const toggleRole = (id) => {
    setChosenRoles((list) => (list.includes(id) ? list.filter((r) => r !== id) : [...list, id]));
    setErrors((e) => ({ ...e, roles: "" }));
    setSent(false);
  };

  const toggleSlot = (key) => {
    setFree((list) => (list.includes(key) ? list.filter((s) => s !== key) : [...list, key]));
    setErrors((e) => ({ ...e, free: "" }));
    setSent(false);
  };

  const setField = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
    setSent(false);
  };

  const validate = () => {
    const e = {};
    if (chosenRoles.length === 0) e.roles = "Please choose at least one role.";
    if (free.length === 0) e.free = "Please mark at least one time you are free.";
    if (!form.name.trim()) e.name = "Please enter your name.";

    const phone = form.phone.replace(/[\s-]/g, "");
    if (!/^(\+92|0)?3\d{9}$/.test(phone)) e.phone = "Please enter a valid mobile number.";

    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Please enter a valid email address.";
    if (!form.city.trim()) e.city = "Please enter your city.";
    if (!form.agree) e.agree = "Please confirm that you agree to be contacted.";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (form.website) return;

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSent(true);
    setForm(emptyForm);
    setChosenRoles([]);
    setFree([]);
  };

  return (
    <>
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Get Involved / Be a Volunteer</span>
          <h1 className="display">Give your hands. Give your hours.</h1>
          <p>
            You do not need a medical degree to save a life. Give a few hours a
            week and be part of the trust&apos;s work.
          </p>
        </div>
      </header>

      <section className="block">
        <div className="block-wrap">
          <span className="eyebrow">Step 1</span>
          <h2 className="block-title">Where would you like to help?</h2>
          <p className="step-lead">Choose as many as you like.</p>

          <div className="role-grid">
            {roles.map((r) => {
              const on = chosenRoles.includes(r.id);
              return (
                <button
                  key={r.id}
                  className={`role-card ${on ? "on" : ""}`}
                  role="checkbox"
                  aria-checked={on}
                  onClick={() => toggleRole(r.id)}
                >
                  <span className="role-icon">{r.icon}</span>
                  <h3>{r.name}</h3>
                  <p>{r.text}</p>
                  <span className="role-tick">{on && <FaCheck />}</span>
                </button>
              );
            })}
          </div>
          {errors.roles && <span className="field-error">{errors.roles}</span>}
        </div>
      </section>

      <section className="block block-white">
        <div className="block-wrap">
          <span className="eyebrow">Step 2</span>
          <h2 className="block-title">When are you free?</h2>
          <p className="step-lead">Tap the times that suit you each week.</p>

          <div className="avail-scroll">
            <div className="avail-grid" role="group" aria-label="Weekly availability">
              <span />
              {days.map((d) => (
                <span key={d} className="avail-day">{d}</span>
              ))}

              {slots.map((slot) => (
                <div key={slot} className="avail-row">
                  <span className="avail-slot">{slot}</span>
                  {days.map((d) => {
                    const key = `${d}-${slot}`;
                    const on = free.includes(key);
                    return (
                      <button
                        key={key}
                        className={`avail-cell ${on ? "on" : ""}`}
                        aria-pressed={on}
                        aria-label={`${d} ${slot}`}
                        onClick={() => toggleSlot(key)}
                      >
                        {on && <FaCheck />}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          {errors.free && <span className="field-error">{errors.free}</span>}

          <p className="avail-count">
            {free.length} time slot{free.length === 1 ? "" : "s"} selected
          </p>
        </div>
      </section>

      <section className="form-dark" id="apply">
        <div className="block-wrap form-grid">
          <div>
            <span className="eyebrow">Step 3</span>
            <h2 className="block-title">Tell us about you.</h2>
            <p className="form-lead">
              Our team will call you to talk about the roles you chose and the
              times you are free.
            </p>

            <ul className="apply-summary">
              <li>
                <span>Roles</span>
                <strong>
                  {chosenRoles.length
                    ? chosenRoles.map((id) => roles.find((r) => r.id === id).name).join(", ")
                    : "None chosen yet"}
                </strong>
              </li>
              <li>
                <span>Free times</span>
                <strong>{free.length} per week</strong>
              </li>
            </ul>
          </div>

          <form className="donor-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="v-name">Full name</label>
              <input
                id="v-name"
                type="text"
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="v-phone">Mobile number</label>
                <input
                  id="v-phone"
                  type="tel"
                  placeholder="0300 1234567"
                  value={form.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>

              <div className="field">
                <label htmlFor="v-city">City</label>
                <input
                  id="v-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setField("city", e.target.value)}
                />
                {errors.city && <span className="field-error">{errors.city}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="v-email">Email (optional)</label>
              <input
                id="v-email"
                type="email"
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="field">
              <label htmlFor="v-message">Anything you would like us to know? (optional)</label>
              <textarea
                id="v-message"
                rows="4"
                value={form.message}
                onChange={(e) => setField("message", e.target.value)}
              />
            </div>

            <div className="hp-field" aria-hidden="true">
              <label htmlFor="v-website">Website</label>
              <input
                id="v-website"
                type="text"
                tabIndex="-1"
                autoComplete="off"
                value={form.website}
                onChange={(e) => setField("website", e.target.value)}
              />
            </div>

            <label className="agree">
              <input
                type="checkbox"
                checked={form.agree}
                onChange={(e) => setField("agree", e.target.checked)}
              />
              I agree to be contacted by Riaz Mansoor Trust about volunteering.
            </label>
            {errors.agree && <span className="field-error">{errors.agree}</span>}

            <button type="submit" className="btn btn-coral">
              Send application <FaArrowRight />
            </button>

            {sent && (
              <p className="form-success">
                <FaCheck /> Thank you! We have received your application and will contact you soon.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="block related-block">
        <div className="block-wrap">
          <span className="eyebrow">More ways to help</span>
          <div className="related">
            <Link to="/get-involved/blood-donor">
              Be a Blood Donor <FaArrowRight />
            </Link>
            <Link to="/get-involved/financial-donor">
              Be a Financial Donor <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}