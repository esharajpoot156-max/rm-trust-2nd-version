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

const stats = [
  { id: "thalassemia", label: "Thalassemia Care", value: 18450, icon: <FaDroplet />, color: "#d91c3c" },
  { id: "transfusions", label: "Blood Transfusions", value: 64320, icon: <FaHeartPulse />, color: "#d90479" },
  { id: "hemophilia", label: "Hemophilia Patients", value: 3260, icon: <FaBandage />, color: "#8db600" },
  { id: "cancer", label: "Blood Cancer Support", value: 5870, icon: <FaRibbon />, color: "#009eb3" },
  { id: "camps", label: "Medical Camps", value: 412, icon: <FaUserDoctor />, color: "#0f9d4a" },
  { id: "meals", label: "Meals Served", value: 285600, icon: <FaUtensils />, color: "#f39200" },
  { id: "disaster", label: "Disaster Relief", value: 42800, icon: <FaTriangleExclamation />, color: "#1868db" },
];

function Counter({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let frameId;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * end));
          if (progress < 1) frameId = requestAnimationFrame(tick);
        };
        frameId = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);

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
      <div className="section-head">
        <h2>The Measurable Impact of Your Trust</h2>
        <p>Every number is a life touched, thanks to your Zakat and donations.</p>
      </div>

      <div className="impact-grid">
        {stats.map((s) => (
          <div
            key={s.id}
            className="impact-card"
            style={{ "--card-color": s.color }}
          >
            <span className="impact-icon">{s.icon}</span>
            <div className="impact-inner">
              <strong className="impact-number">
                <Counter end={s.value} />
              </strong>
              <span className="impact-label">{s.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}