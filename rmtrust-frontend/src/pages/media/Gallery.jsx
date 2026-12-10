// src/pages/media/Gallery.jsx
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaXmark,
  FaChevronLeft,
  FaChevronRight,
  FaPlay,
} from "react-icons/fa6";

const categories = ["All", "Patients and care", "Surgical Tower", "Food and water", "Relief and camps", "Events"];

const photos = [
  { file: "care-1.jpg", caption: "A child receiving a free transfusion", category: "Patients and care", shape: "tall" },
  { file: "tower-1.jpg", caption: "The Surgical Tower, rising", category: "Surgical Tower", shape: "wide" },
  { file: "food-1.jpg", caption: "Meals served at the dastarkhwan", category: "Food and water", shape: "square" },
  { file: "camp-1.jpg", caption: "A free medical camp", category: "Relief and camps", shape: "wide" },
  { file: "care-2.jpg", caption: "Doctors with a young patient", category: "Patients and care", shape: "square" },
  { file: "event-1.jpg", caption: "Blood donation drive", category: "Events", shape: "tall" },
  { file: "tower-2.jpg", caption: "Construction progress on site", category: "Surgical Tower", shape: "square" },
  { file: "water-1.jpg", caption: "A new water point for families", category: "Food and water", shape: "tall" },
  { file: "relief-1.jpg", caption: "Relief packs ready to go", category: "Relief and camps", shape: "square" },
  { file: "care-3.jpg", caption: "The thalassemia ward", category: "Patients and care", shape: "wide" },
  { file: "event-2.jpg", caption: "Volunteers at a trust event", category: "Events", shape: "square" },
  { file: "relief-2.jpg", caption: "Flood relief distribution", category: "Relief and camps", shape: "tall" },
];

const tileBg = (file) =>
  `url(/img/gallery/${file}), radial-gradient(circle at 25% 20%, rgba(244, 180, 26, 0.16), transparent 60%), linear-gradient(135deg, #0a6836 0%, #04361c 100%)`;

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [openIndex, setOpenIndex] = useState(null);
  const closeRef = useRef(null);

  const visible =
    filter === "All" ? photos : photos.filter((p) => p.category === filter);

  const close = () => setOpenIndex(null);
  const next = () => setOpenIndex((i) => (i + 1) % visible.length);
  const prev = () => setOpenIndex((i) => (i - 1 + visible.length) % visible.length);

  const chooseCategory = (c) => {
    setFilter(c);
    setOpenIndex(null);
  };

  useEffect(() => {
    if (openIndex === null) return;

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex === null, visible.length]);

  const current = openIndex !== null ? visible[openIndex] : null;

  return (
    <>
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Media / Gallery</span>
          <h1 className="display">Every photo is a life touched.</h1>
          <p>
            A look inside the trust: patients, projects, volunteers and the
            building that is rising.
          </p>
        </div>
      </header>

      <section className="block">
        <div className="block-wrap">
          <div className="dept-filters" role="tablist" aria-label="Photo categories">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                className={`dept-chip ${filter === c ? "active" : ""}`}
                onClick={() => chooseCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <p className="dept-count">
            Showing <strong>{visible.length}</strong> photo{visible.length === 1 ? "" : "s"}
          </p>

          <div className="photo-wall" key={filter}>
            {visible.map((p, i) => (
              <button
                key={p.file}
                className={`photo-tile ${p.shape}`}
                style={{ backgroundImage: tileBg(p.file) }}
                onClick={() => setOpenIndex(i)}
                aria-label={`Open photo: ${p.caption}`}
              >
                <span className="photo-caption">{p.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-inner">
          <h2>Prefer to watch? See our videos.</h2>
          <div className="hero-actions">
            <Link to="/media/video" className="btn btn-coral">
              <FaPlay /> Watch videos
            </Link>
            <Link to="/health/surgical-tower" className="btn btn-outline">
              The Surgical Tower <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={close}
        >
          <button ref={closeRef} className="lb-close" onClick={close} aria-label="Close viewer">
            <FaXmark />
          </button>

          <button
            className="lb-arrow lb-prev"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous photo"
          >
            <FaChevronLeft />
          </button>

          <figure className="lb-figure" onClick={(e) => e.stopPropagation()}>
            <div
              className="lb-image"
              style={{ backgroundImage: tileBg(current.file) }}
              role="img"
              aria-label={current.caption}
            />
            <figcaption>
              <span>{current.caption}</span>
              <small>
                {openIndex + 1} / {visible.length}
              </small>
            </figcaption>
          </figure>

          <button
            className="lb-arrow lb-next"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next photo"
          >
            <FaChevronRight />
          </button>
        </div>
      )}
    </>
  );
}