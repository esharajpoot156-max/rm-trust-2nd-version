// src/components/ImpactSection.jsx
// "The Measurable Impact of Your Trust": seven animated counters.
// Each number counts up once, when it scrolls into view.
// Used on the Home page AND on the separate /impact page.

import { useState, useEffect, useRef } from "react";
import {
  FaDroplet,
  FaHeartPulse,
  FaBandage,
  FaRibbon,
  FaUserDoctor,
  FaUtensils,
  FaTriangleExclamation,
} from "react-icons/fa6";

// Edit the numbers here (later they can come from an admin panel / API)
const stats = [
  { id: "thalassemia", label: "Thalassemia Care", value: 18450, icon: <FaDroplet />, color: "#d90429" },
  { id: "transfusions", label: "Blood Transfusions", value: 64320, icon: <FaHeartPulse />, color: "#9d0208" },
  { id: "hemophilia", label: "Hemophilia Patients", value: 3260, icon: <FaBandage />, color: "#7209b7" },
  { id: "cancer", label: "Blood Cancer Support", value: 5870, icon: <FaRibbon />, color: "#e36414" },
  { id: "camps", label: "Medical Camps", value: 412, icon: <FaUserDoctor />, color: "#2a9d8f" },
  { id: "meals", label: "Meals Served", value: 285600, icon: <FaUtensils />, color: "#a67c00" },
  { id: "disaster", label: "Disaster Relief", value: 42800, icon: <FaTriangleExclamation />, color: "#495057" },
];

// Counts from 0 up to "end" when the element becomes visible on screen
function Counter({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let frameId;

    // Watch the element; start counting when 40% of it is visible
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect(); // run only once

        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // slows down near the end
          setCount(Math.floor(eased * end));
          if (progress < 1) frameId = requestAnimationFrame(tick);
        };
        frameId = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);

    // Cleanup if the user leaves the page
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [end, duration]);

  return <span ref={ref}>{count.toLocaleString("en-US")}</span>;
}

export default function ImpactSection() {
  return (
    <section className="impact" id="impact">
      {/* Heading */}
      <div className="section-head">
        <h2>The Measurable Impact of Your Trust</h2>
        <p>Every number is a life touched, thanks to your Zakat and donations.</p>
      </div>

      {/* Counter cards */}
      <div className="impact-grid">
        {stats.map((s) => (
          <div
            key={s.id}
            className="impact-card"
            style={{ "--card-color": s.color }} // each card's own colour
          >
            <span className="impact-icon">{s.icon}</span>
            <strong className="impact-number">
              <Counter end={s.value} />
            </strong>
            <span className="impact-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}