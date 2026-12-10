// src/pages/media/Video.jsx
// Video page: hero, cinema player with playlist (click to switch, autoplay next).

import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaPlay, FaImages } from "react-icons/fa6";

// Playlist. "src" = file inside public/video/, "poster" (optional) = image inside public/img/.
// TODO: replace with the trust's real videos, titles and descriptions.
const videos = [
  {
    id: "tower",
    title: "The Surgical Tower: our new building is rising",
    text: "A look at the new multi-storey building where more patients will receive surgery and specialised care, free of cost.",
    src: "/video/surgical-tower.mp4",
    poster: "/img/tower-poster.jpg",
  },
  {
    id: "thal",
    title: "Inside the Thalassemia Care Centre",
    text: "How children with thalassemia receive free, safe transfusions and care.",
    src: "/video/thalassemia-care.mp4",
    poster: "",
  },
  {
    id: "zakat",
    title: "Zakat se Zindagi",
    text: "How your Zakat keeps patients alive and families together.",
    src: "/video/zakat-se-zindagi.mp4",
    poster: "",
  },
  {
    id: "food",
    title: "Dastarkhwan: feeding hope",
    text: "Fresh meals served every day to patients, families and people in need.",
    src: "/video/dastarkhwan.mp4",
    poster: "",
  },
];

// Turn seconds into m:ss (e.g. 34 -> 0:34)
const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};

export default function Video() {
  const [index, setIndex] = useState(0);          // index of the video being shown
  const [autoNext, setAutoNext] = useState(true); // play the next video when one ends
  const [autoStart, setAutoStart] = useState(false); // true after the visitor picks / auto-advances
  const [duration, setDuration] = useState(0);    // length of the current video (seconds)
  const [failed, setFailed] = useState(false);    // true if the video file could not load

  const current = videos[index];

  // Switch to another video
  const choose = (i) => {
    setIndex(i);
    setAutoStart(true); // start playing right away
    setDuration(0);
    setFailed(false);
  };

  // When a video ends: go to the next one (if autoplay-next is on and there is one)
  const handleEnded = () => {
    if (autoNext && index < videos.length - 1) choose(index + 1);
  };

  return (
    <>
      {/* ===== Hero ===== */}
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Media / Video</span>
          <h1 className="display">See the work. Hear the stories.</h1>
          <p>
            Short films from inside the trust: our patients, our projects and
            the building that is rising.
          </p>
        </div>
      </header>

      {/* ===== Cinema: player + playlist ===== */}
      <section className="cinema">
        <div className="cinema-grid">
          {/* Left: player + details */}
          <div>
            <div className="cinema-screen">
              {failed ? (
                <div className="cinema-missing">
                  <FaPlay />
                  <p>This video is not available yet.</p>
                </div>
              ) : (
                // key makes the player reload whenever the video changes
                <video
                  key={current.id}
                  controls
                  preload="metadata"
                  autoPlay={autoStart}
                  poster={current.poster || undefined}
                  onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                  onEnded={handleEnded}
                  onError={() => setFailed(true)}
                >
                  <source src={current.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>

            <div className="cinema-info">
              <span className="cinema-count">
                Video {index + 1} of {videos.length}
                {duration > 0 && ` · ${formatTime(duration)}`}
              </span>
              <h2>{current.title}</h2>
              <p>{current.text}</p>
            </div>
          </div>

          {/* Right: playlist */}
          <aside className="playlist">
            <div className="playlist-head">
              <h3>Playlist</h3>

              {/* Autoplay-next switch */}
              <label className="switch">
                <input
                  type="checkbox"
                  checked={autoNext}
                  onChange={(e) => setAutoNext(e.target.checked)}
                />
                <span>Autoplay next</span>
              </label>
            </div>

            <ul>
              {videos.map((v, i) => (
                <li key={v.id}>
                  <button
                    className={`playlist-item ${index === i ? "active" : ""}`}
                    aria-current={index === i}
                    onClick={() => choose(i)}
                  >
                    <span className="playlist-num">
                      {index === i ? <FaPlay /> : String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="playlist-title">{v.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* ===== Links ===== */}
      <section className="cta-band">
        <div className="cta-inner">
          <h2>Be part of the next story.</h2>
          <div className="hero-actions">
            <Link to="/bank-details" className="btn btn-coral">
              Donate Now <FaArrowRight />
            </Link>
            <Link to="/media/gallery" className="btn btn-outline">
              <FaImages /> See the gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}