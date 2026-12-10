// src/components/HeroCarousel.jsx
// Home page banner slider: 3 slides, auto-play, arrows, dots, swipe on mobile.

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const DELAY = 6000; // time per slide (ms)
const TOTAL_SLIDES = 3;

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);   // index of the visible slide
  const [paused, setPaused] = useState(false); // true while the mouse is over the banner
  const [touchStartX, setTouchStartX] = useState(0);

  // Go to a slide (wraps around at both ends)
  const goTo = (index) => setCurrent((index + TOTAL_SLIDES) % TOTAL_SLIDES);
  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  // Auto-play: the timer restarts whenever the slide changes (also after manual clicks)
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % TOTAL_SLIDES), DELAY);
    return () => clearInterval(timer);
  }, [current, paused]);

  // Swipe support for mobile
  const handleTouchStart = (e) => setTouchStartX(e.changedTouches[0].clientX);
  const handleTouchEnd = (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 50) {          // ignore tiny movements
      diff < 0 ? next() : prev();
    }
  };

  return (
    <section
      className="hero-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* ===== Slide 1: red banner (25 lakh patients) ===== */}
      <div className={`slide slide-red ${current === 0 ? "active" : ""}`}>
        <img
          className="slide-bg"
          src="/img/banner1.jpg"
          alt="Free treatment for Thalassemia patients"
        />
        <div className="slide-content slide-1">
          {/* Line 1: huge "25" + "لاکھ" side by side */}
          <h2 className="anim big-line" dir="rtl">
            <span className="num">25</span>
            <span className="urdu">لاکھ</span>
          </h2>
          {/* Line 2 and 3 */}
          <p className="anim urdu line-2" dir="rtl">مریضوں کا مفت علاج</p>
          <p className="anim urdu line-3" dir="rtl">وسیلہ بنی آپ کی زکوۃ و عطیات</p>
          <Link to="/bank-details" className="anim hero-btn hero-btn-white">Donate Now</Link>
        </div>
      </div>

      {/* ===== Slide 2: yellow banner (Thalassemia Care Centre) ===== */}
      <div className={`slide slide-yellow ${current === 1 ? "active" : ""}`}>
        <img
          className="slide-bg"
          src="/img/banner2.jpg"
          alt="Pakistan's largest Thalassemia Care Centre"
        />
        <div className="slide-content slide-2">
          <small className="anim">PAKISTAN'S LARGEST</small>
          <h2 className="anim">Thalassemia <span>Care Centre</span></h2>
          <p className="anim urdu" dir="rtl">تھیلے سیمیا کے مریض بچوں کیلئے مفت اور محفوظ علاج گاہ</p>
          <p className="anim small">
            Life-saving transfusions and all needed facilities under one roof for every child, free of cost
          </p>
          <div className="anim row">
            <Link to="/bank-details" className="hero-btn hero-btn-red">Support a Child</Link>
            <div className="hero-stat"><strong>5,000+</strong><span>Patients</span></div>
          </div>
        </div>
      </div>

      {/* ===== Slide 3: photo banner (Zakat se Zindagi) ===== */}
      <div className={`slide slide-photo ${current === 2 ? "active" : ""}`}>
        <img
          className="slide-bg"
          src="/img/banner3.jpg"
          alt="Zakat se Zindagi"
        />
        <div className="slide-content slide-3">
          <h2 className="anim">Zakat <em>se</em> Zindagi</h2>
          <p className="anim urdu" dir="rtl">کیونکہ انکی سانس دل سے نہیں، آپ کی زکوۃ سے چلتی ہے</p>
          <Link to="/bank-details" className="anim hero-btn hero-btn-red">Support a Child</Link>
        </div>
      </div>

      {/* Previous / next arrows */}
      <button className="hero-arrow prev" aria-label="Previous slide" onClick={prev}>&#10094;</button>
      <button className="hero-arrow next" aria-label="Next slide" onClick={next}>&#10095;</button>

      {/* Dots (one per slide) */}
      <div className="hero-dots">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            className={current === i ? "active" : ""}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}