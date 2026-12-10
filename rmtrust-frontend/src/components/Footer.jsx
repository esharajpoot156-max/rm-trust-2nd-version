// src/components/Footer.jsx
// Footer shown on every page: logo + mission, link columns, contact info, copyright.

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
} from "react-icons/fa6";
import { contactInfo, socialLinks } from "../data/navData";

// Map each social name (from navData.js) to its icon
const iconMap = {
  Facebook: <FaFacebookF />,
  Instagram: <FaInstagram />,
  LinkedIn: <FaLinkedinIn />,
  X: <FaXTwitter />,
};

// Link columns (paths match the routes in navData.js)
const footerColumns = [
  {
    title: "Health Services",
    links: [
      { label: "Thalassemia", path: "/health/thalassemia" },
      { label: "Hemophilia", path: "/health/hemophilia" },
      { label: "Blood Disorders", path: "/health/blood-disorders" },
      { label: "Surgical Tower", path: "/health/surgical-tower" },
      { label: "Departments", path: "/health/departments" },
    ],
  },
  {
    title: "Welfare Services",
    links: [
      { label: "Food Project", path: "/welfare/food-project" },
      { label: "Water Project", path: "/welfare/water-project" },
      { label: "Qurbani", path: "/welfare/qurbani" },
      { label: "Disaster", path: "/welfare/disaster" },
      { label: "Education", path: "/welfare/education" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Donate Now", path: "/bank-details" },
      { label: "Be a Blood Donor", path: "/get-involved/blood-donor" },
      { label: "Be a Volunteer", path: "/get-involved/volunteer" },
      { label: "About Us", path: "/about/introduction" },
      { label: "Contact Us", path: "/contact" },
      { label: "Our Programs", path: "/programs" },
    ],
  },
];

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Column 1: logo, mission line, social icons */}
        <div className="footer-about">
          {logoError ? (
            <div className="footer-brand-lockup">
              <span className="brand-mark">RM</span>
              <span className="brand-name">
                Riaz Mansoor <span>Trust</span>
              </span>
            </div>
          ) : (
            <img
              src="/img/logo.png"
              alt="Riaz Mansoor Trust"
              className="footer-logo"
              onError={() => setLogoError(true)}
            />
          )}
          <p>Free treatment, relief and dignity for those who need it most.</p>

          <div className="footer-social">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
              >
                {iconMap[item.name]}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {footerColumns.map((col) => (
          <div key={col.title} className="footer-col">
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact column */}
        <div className="footer-col">
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li>
              <FaPhone /> <a href={contactInfo.phoneLink}>{contactInfo.phone}</a>
            </li>
            <li>
              <FaPhone /> <a href="tel:+923305305305">03 305 305 305</a>
            </li>
            <li>
              <FaEnvelope /> <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </li>
            <li>
              <FaLocationDot /> <span>{contactInfo.address}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright line */}
      <div className="footer-bottom">
        © 2026 Riaz Mansoor Trust. All rights reserved.
      </div>
    </footer>
  );
}