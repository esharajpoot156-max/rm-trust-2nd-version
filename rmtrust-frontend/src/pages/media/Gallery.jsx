// src/pages/media/Gallery.jsx
// Gallery page: hero, category chips, masonry photo wall, and a full-screen viewer (lightbox).

import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaXmark,
  FaChevronLeft,
  FaChevronRight,
  FaPlay,
} from "react-icons/fa6";

// Category chips ("All" shows everything)
const categories = ["All", "Patients and care", "Surgical Tower", "Food and water", "Relief and camps", "Events"];

// Photos. "file" = file name inside public/img/gallery/, "shape" = tile proportions
// (tall, wide or square) so the wall looks varied.
// TODO: replace with the trust's real photos and captions.
const photos = [
  { file: "care-1.jpg",    caption: "A child receiving a free transfusion",       category: "Patients and care", shape: "tall" },
  { file: "tower-1.jpg",   caption: "The Surgical Tower, rising",                 category: "Surgical Tower",    shape: "wide" },
  { file: "food-1.jpg",    caption: "Meals served at the dastarkhwan",            category: "Food and water",    shape: "square" },
  { file: "camp-1.jpg",    caption: "A free medical camp",                        category: "Relief and camps",  shape: "wide" },
  { file: "care-2.jpg",    caption: "Doctors with a young patient",               category: "Patients and care", shape: "square" },
  { file: "event-1.jpg",   caption: "Blood donation drive",                       category: "Events",            shape: "tall" },
  { file: "tower-2.jpg",   caption: "Construction progress on site",              category: "Surgical Tower",    shape: "square" },
  { file: "water-1.jpg",   caption: "A new water point for families",             category: "Food and water",    shape: "tall" },
  { file: "relief-1.jpg",  caption: "Relief packs ready to go",                   category: "Relief and camps",  shape: "square" },
  { file: "care-3.jpg",    caption: "The thalassemia ward",                       category: "Patients and care", shape: "wide" },
  { file: "event-2.jpg",   caption: "Volunteers at a trust event",                category: "Events",            shape: "square" },
  { file: "relief-2.jpg",  caption: "Flood relief distribution",                  category: "Relief and camps",  shape: "tall" },
];

export default function Gallery() {
  const [filter, setFilter] = useState("All");   // selected category chip
  const [openIndex, setOpenIndex] = useState(null); // index (in the visible list) of the open photo
  const closeRef = useRef(null);                  // close button, focused when the viewer opens

  // Photos of the selected category
  const visible =
    filter === "All" ? photos : photos.filter((p) => p.category === filter);

  // Viewer controls (wrap around at both ends)
  const close = () => setOpenIndex(null);
  const next = () => setOpenIndex((i) => (i + 1) % visible.length);
  const prev = () => setOpenIndex((i) => (i - 1 + visible.length) % visible.length);

  // Change category: also closes the viewer
  const chooseCategory = (c) => {
    setFilter(c);
    setOpenIndex(null);
  };

  // While the viewer is open: keyboard control, no page scrolling, focus on the close button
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

    // Cleanup when the viewer closes or the page changes
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex === null, visible.length]);

  const current = openIndex !== null ? visible[openIndex] : null;

  return (
    <>
      {/* ===== Hero ===== */}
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

      {/* ===== Chips + photo wall ===== */}
      <section className="block">
        <div className="block-wrap">
          {/* Category chips */}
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

          {/* Masonry wall (key replays the fade-in whenever the category changes) */}
          <div className="photo-wall" key={filter}>
            {visible.map((p, i) => (
              <button
                key={p.file}
                className={`photo-tile ${p.shape}`}
                style={{ backgroundImage: `url(/img/gallery/${p.file})` }}
                onClick={() => setOpenIndex(i)}
                aria-label={`Open photo: ${p.caption}`}
              >
                <span className="photo-caption">{p.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Link to the videos ===== */}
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

      {/* ===== Full-screen viewer ===== */}
      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={close}   /* click on the dark background closes it */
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

          {/* Photo + caption (clicks here must not close the viewer) */}
          <figure className="lb-figure" onClick={(e) => e.stopPropagation()}>
            <div
              className="lb-image"
              style={{ backgroundImage: `url(/img/gallery/${current.file})` }}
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