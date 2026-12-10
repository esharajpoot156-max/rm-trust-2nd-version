// src/components/ContactSection.jsx
// "Get in Touch" block for the Home page: four contact cards + WhatsApp button.
// The full enquiry form lives on the /contact page.

import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaCircleQuestion,
  FaWhatsapp,
  FaArrowRight,
} from "react-icons/fa6";
import { contactInfo } from "../data/navData";

// TODO: confirm the trust's WhatsApp number (digits only, with country code).
// The same number is used in Contact.jsx and WhatsAppButton.jsx.
const WHATSAPP_NUMBER = "923305305305";

// Link that opens the address in Google Maps
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  contactInfo.address
)}`;

export default function ContactSection() {
  return (
    <section className="touch" id="get-in-touch">
      {/* Heading */}
      <div className="touch-head">
        <h2>Get in Touch</h2>
        <p>
          Questions about donating, treatment or volunteering? We are one
          message away.
        </p>
      </div>

      {/* Four contact cards */}
      <div className="touch-grid">
        {/* 1. Email */}
        <a href={`mailto:${contactInfo.email}`} className="touch-card">
          <span className="touch-icon">
            <FaEnvelope />
          </span>
          <small>Support Email</small>
          <strong>{contactInfo.email}</strong>
        </a>

        {/* 2. Phone (two numbers) */}
        <div className="touch-card">
          <span className="touch-icon">
            <FaPhone />
          </span>
          <small>Phone Support</small>
          <a href="tel:+923305305305">03 305 305 305</a>
          <a href={contactInfo.phoneLink}>042 3741 2239</a>
        </div>

        {/* 3. Location */}
        <a
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="touch-card"
        >
          <span className="touch-icon">
            <FaLocationDot />
          </span>
          <small>Location</small>
          <strong>{contactInfo.address}</strong>
        </a>

        {/* 4. Need help? (links to the full contact page) */}
        <Link to="/contact" className="touch-card">
          <span className="touch-icon">
            <FaCircleQuestion />
          </span>
          <small>Need Help?</small>
          <strong>We are here to help you</strong>
        </Link>
      </div>

      {/* Buttons */}
      <div className="touch-actions">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-coral"
        >
          <FaWhatsapp /> Chat on WhatsApp
        </a>
        <Link to="/contact" className="btn btn-outline">
          Send a message <FaArrowRight />
        </Link>
      </div>
    </section>
  );
}