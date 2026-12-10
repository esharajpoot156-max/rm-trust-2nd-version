// src/components/TowerSection.jsx
// Surgical Tower block for the Home page: heading, short text, badges, buttons and the video.
// The full story (facilities, interactive tower) lives on /health/surgical-tower.

import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaClock, FaHandHoldingHeart, FaPlay } from "react-icons/fa6";

export default function TowerSection() {
  const [failed, setFailed] = useState(false);

  return (
    <section className="tower-home" id="surgical-tower">
      <div className="tower-home-inner">
        <div className="tower-home-text">
          <span className="eyebrow">Surgical Tower</span>
          <h2>Our new building is rising.</h2>
          <p>
            A new multi-storey facility is being built so more patients can
            receive surgery and specialised care, free of cost. Watch the story
            and be part of it.
          </p>

          <div className="tower-badges">
            <span>
              <FaHandHoldingHeart /> Free treatment
            </span>
            <span>
              <FaClock /> 24/7 care
            </span>
          </div>

          <div className="hero-actions">
            <Link to="/bank-details" className="btn btn-coral">
              Support the Tower <FaArrowRight />
            </Link>
            <Link to="/health/surgical-tower" className="btn btn-outline">
              Explore the tower
            </Link>
          </div>
        </div>

        <div className="video-frame">
          {failed ? (
            <div className="cinema-missing">
              <FaPlay />
              <p>This video is not available yet.</p>
            </div>
          ) : (
            <video
              controls
              preload="metadata"
              poster="/assets/aistudio/banner3_d2d5a7a0.jpg"
              onError={() => setFailed(true)}
            >
              <source src="/video/surgical-tower.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}
        </div>
      </div>
    </section>
  );
}