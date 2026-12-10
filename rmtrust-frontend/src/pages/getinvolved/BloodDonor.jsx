// src/pages/getinvolved/BloodDonor.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheck, FaDroplet } from "react-icons/fa6";

const checks = [
  "I am between 18 and 60 years old",
  "I weigh at least 50 kg",
  "I feel healthy and well today",
  "I have not donated blood in the last 3 months",
  "I am not pregnant or breastfeeding, and have no fever or infection",
];

const compatibility = {
  "O-": ["All blood groups"],
  "O+": ["O+", "A+", "B+", "AB+"],
  "A-": ["A-", "A+", "AB-", "AB+"],
  "A+": ["A+", "AB+"],
  "B-": ["B-", "B+", "AB-", "AB+"],
  "B+": ["B+", "AB+"],
  "AB-": ["AB-", "AB+"],
  "AB+": ["AB+"],
};
const groups = Object.keys(compatibility);

const emptyForm = { name: "", phone: "", city: "", lastDonation: "", agree: false, website: "" };

export default function BloodDonor() {
  const [checked, setChecked] = useState([]);
  const [group, setGroup] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const toggleCheck = (i) => {
    setChecked((list) => (list.includes(i) ? list.filter((x) => x !== i) : [...list, i]));
  };
  const eligible = checked.length === checks.length;

  const setField = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
    setSent(false);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";

    const phone = form.phone.replace(/[\s-]/g, "");
    if (!/^(\+92|0)?3\d{9}$/.test(phone)) e.phone = "Please enter a valid mobile number.";

    if (!form.city.trim()) e.city = "Please enter your city.";
    if (!group) e.group = "Please choose your blood group above.";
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
  };

  return (
    <>
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Get Involved / Be a Blood Donor</span>
          <h1 className="display">Their lives hang on a drop.</h1>
          <p>
            One donation can keep a child with thalassemia healthy for weeks.
            Register as a donor and we will call you when your group is needed.
          </p>
        </div>
      </header>

      <section className="block">
        <div className="block-wrap donor-grid">
          <div>
            <span className="eyebrow">Step 1</span>
            <h2 className="block-title">Can you donate?</h2>

            <div className="check-list">
              {checks.map((c, i) => {
                const on = checked.includes(i);
                return (
                  <button
                    key={c}
                    className={`check-row ${on ? "on" : ""}`}
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => toggleCheck(i)}
                  >
                    <span className="check-box">{on && <FaCheck />}</span>
                    {c}
                  </button>
                );
              })}
            </div>

            <p className={`eligible-msg ${eligible ? "yes" : ""}`}>
              {eligible
                ? "You look eligible to donate. Please register below."
                : "Tick every box that is true for you. Not sure? Register anyway and our team will check with you."}
            </p>
          </div>

          <div>
            <span className="eyebrow">Step 2</span>
            <h2 className="block-title">Your blood group.</h2>

            <div className="group-grid" role="radiogroup" aria-label="Blood group">
              {groups.map((g) => (
                <button
                  key={g}
                  role="radio"
                  aria-checked={group === g}
                  className={`group-btn ${group === g ? "active" : ""}`}
                  onClick={() => {
                    setGroup(g);
                    setErrors((e) => ({ ...e, group: "" }));
                  }}
                >
                  {g}
                </button>
              ))}
            </div>

            <div className="compat">
              {group ? (
                <>
                  <FaDroplet />
                  <p>
                    <b>{group}</b> blood can help patients with:{" "}
                    <strong>{compatibility[group].join(", ")}</strong>
                  </p>
                </>
              ) : (
                <p>Choose your blood group to see who your blood can help.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="form-dark" id="register">
        <div className="block-wrap form-grid">
          <div>
            <span className="eyebrow">Step 3</span>
            <h2 className="block-title">Register as a donor.</h2>
            <p className="form-lead">
              We only call when a patient needs your blood group. You can say no
              at any time.
            </p>
          </div>

          <form className="donor-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="phone">Mobile number</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="0300 1234567"
                  value={form.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>

              <div className="field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setField("city", e.target.value)}
                />
                {errors.city && <span className="field-error">{errors.city}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="last">Last donation (optional)</label>
              <input
                id="last"
                type="date"
                value={form.lastDonation}
                onChange={(e) => setField("lastDonation", e.target.value)}
              />
            </div>

            <p className="form-group-line">
              Blood group: <strong>{group || "not chosen yet"}</strong>
            </p>
            {errors.group && <span className="field-error">{errors.group}</span>}

            <div className="hp-field" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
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
              I agree to be contacted by Riaz Mansoor Trust about blood donation.
            </label>
            {errors.agree && <span className="field-error">{errors.agree}</span>}

            <button type="submit" className="btn btn-coral">
              Register as a donor <FaArrowRight />
            </button>

            {sent && (
              <p className="form-success">
                <FaCheck /> Thank you! We have received your details and will contact you soon.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="block related-block">
        <div className="block-wrap">
          <span className="eyebrow">More ways to help</span>
          <div className="related">
            <Link to="/get-involved/financial-donor">
              Be a Financial Donor <FaArrowRight />
            </Link>
            <Link to="/get-involved/volunteer">
              Be a Volunteer <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}