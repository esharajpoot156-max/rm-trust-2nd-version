// src/pages/Contact.jsx
// Contact page: hero, split layout (contact details panel + enquiry form with topic chips),
// WhatsApp button and a "find us" block with a map link.

import { useState } from "react";
import {
  FaArrowRight,
  FaCheck,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaWhatsapp,
} from "react-icons/fa6";
import { contactInfo } from "../data/navData";

// TODO: confirm the trust's WhatsApp number with the client (digits only, with country code)
const WHATSAPP_NUMBER = "923305305305";

// Second phone line from the requirements doc
const phone2 = { label: "03 305 305 305", link: "tel:+923305305305" };

// Topic chips. The chosen topic is sent with the message.
const topics = ["Donation", "Treatment", "Volunteering", "Blood donation", "Other"];

// Link that opens the address in Google Maps
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  contactInfo.address
)}`;

// Empty form values
const emptyForm = { name: "", phone: "", email: "", message: "", website: "" };

export default function Contact() {
  const [topic, setTopic] = useState("Donation");  // selected topic chip
  const [form, setForm] = useState(emptyForm);     // form values
  const [errors, setErrors] = useState({});        // validation errors by field
  const [sent, setSent] = useState(false);         // true after a successful submit

  // Update one form field
  const setField = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" })); // clear that field's error
    setSent(false);
  };

  // Validate the form; returns an object of errors (empty = valid)
  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";

    // Accept Pakistani mobile numbers like 0300 1234567 or +92 300 1234567
    const phone = form.phone.replace(/[\s-]/g, "");
    if (!/^(\+92|0)?3\d{9}$/.test(phone)) e.phone = "Please enter a valid mobile number.";

    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) e.message = "Please write a short message (at least 10 characters).";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();

    // Spam trap: real visitors never see the hidden "website" field, bots fill it
    if (form.website) return;

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // TODO: send { ...form, topic } to the backend here
    setSent(true);
    setForm(emptyForm);
  };

  return (
    <>
      {/* ===== Hero ===== */}
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Contact</span>
          <h1 className="display">We are one message away.</h1>
          <p>
            Questions about donating, treatment or volunteering? Write, call or
            visit, and our team will help.
          </p>
        </div>
      </header>

      {/* ===== Split: details panel + form ===== */}
      <section className="contact-split">
        {/* Left: contact details */}
        <div className="contact-panel">
          <span className="eyebrow">Reach us</span>

          <a href={`mailto:${contactInfo.email}`} className="contact-row">
            <FaEnvelope />
            <span>
              <small>Support email</small>
              {contactInfo.email}
            </span>
          </a>

          <a href={contactInfo.phoneLink} className="contact-row">
            <FaPhone />
            <span>
              <small>Phone support</small>
              {contactInfo.phone}
            </span>
          </a>

          <a href={phone2.link} className="contact-row">
            <FaPhone />
            <span>
              <small>Phone support</small>
              {phone2.label}
            </span>
          </a>

          <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="contact-row">
            <FaLocationDot />
            <span>
              <small>Location</small>
              {contactInfo.address}
            </span>
          </a>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-coral contact-wa"
          >
            <FaWhatsapp /> Chat on WhatsApp
          </a>
        </div>

        {/* Right: enquiry form */}
        <div className="contact-form-wrap">
          <span className="eyebrow">Send a message</span>
          <h2 className="block-title">What is it about?</h2>

          {/* Topic chips */}
          <div className="topic-chips" role="radiogroup" aria-label="Topic">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={topic === t}
                className={topic === t ? "active" : ""}
                onClick={() => setTopic(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="c-name">Full name</label>
              <input
                id="c-name"
                type="text"
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="c-phone">Mobile number</label>
                <input
                  id="c-phone"
                  type="tel"
                  placeholder="0300 1234567"
                  value={form.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>

              <div className="field">
                <label htmlFor="c-email">Email (optional)</label>
                <input
                  id="c-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setField("email", e.target.value)}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="c-message">Your message</label>
              <textarea
                id="c-message"
                rows="5"
                value={form.message}
                onChange={(e) => setField("message", e.target.value)}
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            {/* Spam trap: hidden from people, bots fill it in */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="c-website">Website</label>
              <input
                id="c-website"
                type="text"
                tabIndex="-1"
                autoComplete="off"
                value={form.website}
                onChange={(e) => setField("website", e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-dark">
              Send message <FaArrowRight />
            </button>

            {/* Success message */}
            {sent && (
              <p className="form-success dark-text">
                <FaCheck /> Thank you! We have received your message and will reply soon.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* ===== Find us ===== */}
      <section className="find-us">
        <div className="find-us-inner">
          <div>
            <span className="eyebrow">Find us</span>
            <h2>Come and see the work for yourself.</h2>
            <p>{contactInfo.address}</p>
            {/* TODO: confirm the visiting hours with the client */}
            <p className="find-hours">Visiting hours: to be confirmed.</p>
          </div>

          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-coral"
          >
            <FaLocationDot /> Open in Google Maps
          </a>
        </div>
      </section>
    </>
  );
}