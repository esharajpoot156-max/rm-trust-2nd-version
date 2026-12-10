// src/components/ProgramsSection.jsx
// "Our Specialized Programs": ten rounded gradient cards.
// A card opens automatically when the cursor moves over it (hover),
// and also on click / keyboard focus (for phones and keyboard users).

import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FaDroplet,
  FaBandage,
  FaRibbon,
  FaShieldVirus,
  FaHeartPulse,
  FaRegHeart,
  FaSquarePlus,
  FaBottleDroplet,
  FaWater,
  FaBowlFood,
} from "react-icons/fa6";

// Program data. color = top of the gradient, color2 = bottom (darker).
// image = optional photo inside public/img/programs/ (leave "" for gradient only).
// TODO: replace the descriptions with the trust's real text.
const programs = [
  { id: "thalassemia", title: "Thalassemia", icon: <FaDroplet />, color: "#e0485c", color2: "#a8182f", image: "/img/programs/thalassemia.jpg", text: "Free transfusions and care so every child can grow up healthy." },
  { id: "hemophilia", title: "Hemophilia", icon: <FaBandage />, color: "#a24bb8", color2: "#5a1d78", image: "/img/programs/hemophilia.jpg", text: "Clotting factor support and care for patients who bleed easily." },
  { id: "blood-cancer", title: "Blood Cancer", icon: <FaRibbon />, color: "#e0485c", color2: "#b03a52", image: "/img/programs/blood-cancer.jpg", text: "Treatment support for patients fighting blood cancer." },
  { id: "hepatitis", title: "Hepatitis", icon: <FaShieldVirus />, color: "#1b9a8c", color2: "#06403a", image: "", text: "Screening, vaccination and treatment for hepatitis patients." },
  { id: "diabetes", title: "Diabetes", icon: <FaHeartPulse />, color: "#3d8be0", color2: "#1d4f9a", image: "", text: "Testing, medicines and guidance for patients living with diabetes." },
  { id: "aids", title: "AIDS", icon: <FaRegHeart />, color: "#d44a4f", color2: "#97232b", image: "", text: "Testing, treatment and compassionate care for patients with AIDS." },
  { id: "medical-camp", title: "Medical Camp", icon: <FaSquarePlus />, color: "#46ad54", color2: "#1f6a2c", image: "", text: "Free medical camps that bring check-ups and medicines to communities." },
  { id: "blood-bank", title: "Blood Bank", icon: <FaBottleDroplet />, color: "#b82a3c", color2: "#781422", image: "", text: "Safe blood for patients, made possible by generous blood donors." },
  { id: "disaster", title: "Disaster", icon: <FaWater />, color: "#f08a1c", color2: "#b25a08", image: "", text: "Quick relief for families affected by floods, earthquakes and other disasters." },
  { id: "dastarkhwan", title: "Dastarkhwan", icon: <FaBowlFood />, color: "#b0742a", color2: "#6d4210", image: "", text: "Free meals for patients, families and people in need." },
];

export default function ProgramsSection() {
  const [active, setActive] = useState(0); // index of the open card (first one by default)
  const timer = useRef(null);              // small delay so the cards don't flicker while resizing

  // Open a card after a short pause (used by hover)
  const openSoon = (i) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(i), 90);
  };

  // Cancel a pending open when the cursor leaves
  const cancel = () => clearTimeout(timer.current);

  return (
    <section className="programs" id="programs">
      {/* Heading */}
      <div className="section-head">
        <h2>Our Specialized Programs</h2>
        <p>
          Ten programs giving patients and families free treatment, relief and
          hope across Pakistan.
        </p>
      </div>

      {/* Cards */}
      <div className="program-list">
        {programs.map((p, i) => (
          <article
            key={p.id}
            className={`program-card ${active === i ? "active" : ""}`}
            style={{ "--c1": p.color, "--c2": p.color2 }}  // each card's own gradient
            tabIndex={0}
            aria-label={p.title}
            onMouseEnter={() => openSoon(i)}
            onMouseLeave={cancel}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            {/* Optional photo under the colour */}
            {p.image && (
              <div className="program-photo" style={{ backgroundImage: `url(${p.image})` }} />
            )}

            {/* Curved line decoration */}
            <span className="program-swoosh" />

            {/* Closed state: icon circle at the top + vertical title at the bottom */}
            <span className="program-chip">{p.icon}</span>
            <span className="program-vert">{p.title}</span>

            {/* Open state: big ring icon, title, text, button */}
            <div className="program-open">
              <span className="program-ring">{p.icon}</span>
              <div className="program-copy">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <Link to="/bank-details" className="program-btn">
                  Donate Now
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}