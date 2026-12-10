// src/pages/About.jsx
// About Us: ONE page with four separate sections.
// The dropdown links (/about/introduction, /about/our-journey, ...) all open this
// page and scroll to the matching section (the last part of the URL = section id).

import { useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  FaBullseye,
  FaEye,
  FaCertificate,
  FaFileInvoiceDollar,
  FaMosque,
  FaArrowRight,
} from "react-icons/fa6";
import { navLinks } from "../data/navData";

// Reuse the About Us dropdown items as the sticky tabs under the page heading
const aboutLinks = navLinks.find((item) => item.label === "About Us").children;

// TODO: replace the years and text with the trust's real history
const milestones = [
  {
    year: "20XX",
    title: "Free thalassemia treatment begins",
    text: "The trust opens its doors to children with thalassemia who could never afford regular transfusions.",
  },
  {
    year: "20XX",
    title: "Care grows beyond thalassemia",
    text: "Hemophilia, blood cancer and other blood disorders join the list of conditions treated free of cost.",
  },
  {
    year: "20XX",
    title: "Relief reaches beyond the hospital",
    text: "Food, water, Qurbani and disaster relief projects reach families across Pakistan.",
  },
  {
    year: "Today",
    title: "The Surgical Tower rises",
    text: "A new multi-storey building is under construction so more patients can receive surgery and specialised care free of cost.",
  },
];

// TODO: replace with the real certificates and exemptions
const certificates = [
  {
    icon: <FaCertificate />,
    title: "Registered Trust",
    text: "Officially registered as a charitable trust. Registration details and certificate copy will be shown here.",
    tag: "Certificate coming soon",
  },
  {
    icon: <FaFileInvoiceDollar />,
    title: "Tax Exemption",
    text: "Donations are eligible for tax exemption. The exemption certificate will be shown here.",
    tag: "Certificate coming soon",
  },
  {
    icon: <FaMosque />,
    title: "Zakat Eligible",
    text: "Zakat donations can be given to the trust. All bank accounts are marked Zakat eligible.",
    tag: "See bank details",
  },
];

export default function About() {
  const { pathname } = useLocation();

  // Scroll to the section named in the URL, e.g. /about/our-journey -> #our-journey.
  // The small delay lets Layout finish its own "scroll to top" first.
  useEffect(() => {
    const id = pathname.split("/").pop();
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {/* ===== Page heading ===== */}
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">About Us</span>
          <h1 className="display">Care that never sends a bill.</h1>
          <p>
            Free treatment, relief and dignity for the patients and families who
            need it most.
          </p>
        </div>
      </header>

      {/* ===== Sticky tabs: jump between the four sections ===== */}
      <nav className="about-tabs" aria-label="About sections">
        <div className="about-tabs-inner">
          {aboutLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* ===== 1. Introduction ===== */}
      <section id="introduction" className="about-section about-intro">
        <div className="wrap">
          <span className="section-num">01 / Introduction</span>
          <div className="intro-grid">
            {/* TODO: replace with the trust's real introduction */}
            <h2 className="intro-quote">
              No patient should be turned away because they <span>cannot pay.</span>
            </h2>

            <div className="intro-text">
              <p>
                Riaz Mansoor Trust is a charity in Lahore that provides free
                treatment for patients with thalassemia, hemophilia, blood cancer
                and other illnesses.
              </p>
              <p>
                Beyond the hospital, the trust runs food, water, Qurbani and
                disaster relief projects. Every service is free of cost, funded by
                Zakat, Sadaqah and donations from people who care.
              </p>
              <Link to="/programs" className="btn btn-dark">
                See our programs <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. Our Journey ===== */}
      <section id="our-journey" className="about-section about-journey">
        <div className="wrap">
          <span className="section-num">02 / Our Journey</span>
          <h2 className="about-title">How we got here</h2>

          <div className="timeline">
            {milestones.map((m) => (
              <div key={m.title} className="timeline-item">
                <span className="timeline-year">{m.year}</span>
                <div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3. Mission & Vision ===== */}
      <section id="mission-vision" className="about-section about-mv">
        <div className="wrap">
          <span className="section-num">03 / Mission &amp; Vision</span>
          <h2 className="about-title">What we do, and where we are going</h2>

          <div className="mv-grid">
            {/* TODO: replace with the trust's real mission and vision */}
            <div className="mv-panel mv-mission">
              <FaBullseye className="mv-icon" />
              <div>
                <h3>Our Mission</h3>
                <p>
                  To give free, safe and dignified treatment to patients who could
                  never afford it, funded by Zakat, Sadaqah and donations.
                </p>
              </div>
            </div>

            <div className="mv-panel mv-vision">
              <FaEye className="mv-icon" />
              <div>
                <h3>Our Vision</h3>
                <p>
                  A Pakistan where no patient loses their life because of
                  poverty.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. Certification and Exemptions ===== */}
      <section id="certification" className="about-section about-cert">
        <div className="wrap">
          <span className="section-num">04 / Certification and Exemptions</span>
          <h2 className="about-title">Trusted, registered and transparent</h2>

          <div className="cert-grid">
            {certificates.map((c) => (
              <article key={c.title} className="cert-card">
                {c.icon}
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <span className="cert-tag">{c.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}