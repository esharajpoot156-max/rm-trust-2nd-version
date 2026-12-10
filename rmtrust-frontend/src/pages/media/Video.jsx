// src/pages/media/Video.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaPlay, FaImages } from "react-icons/fa6";

const videos = [
  {
    id: "tower",
    title: "The Surgical Tower: our new building is rising",
    text: "A look at the new multi-storey building where more patients will receive surgery and specialised care, free of cost.",
    src: "/video/surgical-tower.mp4",
    poster: "/assets/aistudio/banner3_d2d5a7a0.jpg",
  },
  {
    id: "thal",
    title: "Inside the Thalassemia Care Centre",
    text: "How children with thalassemia receive free, safe transfusions and care.",
    src: "/video/thalassemia-care.mp4",
    poster: "/assets/aistudio/banner2_37f2b31c.jpg",
  },
  {
    id: "zakat",
    title: "Zakat se Zindagi",
    text: "How your Zakat keeps patients alive and families together.",
    src: "/video/zakat-se-zindagi.mp4",
    poster: "/assets/aistudio/banner1_581ccfec.jpg",
  },
  {
    id: "food",
    title: "Dastarkhwan: feeding hope",
    text: "Fresh meals served every day to patients, families and people in need.",
    src: "/video/dastarkhwan.mp4",
    poster: "",
  },
];

const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};

export default function Video() {
  const [index, setIndex] = useState(0);
  const [autoNext, setAutoNext] = useState(true);
  const [autoStart, setAutoStart] = useState(false);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  const current = videos[index];

  const choose = (i) => {
    setIndex(i);
    setAutoStart(true);
    setDuration(0);
    setFailed(false);
  };

  const handleEnded = () => {
    if (autoNext && index < videos.length - 1) choose(index + 1);
  };

  return (
    <>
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

      <section className="cinema">
        <div className="cinema-grid">
          <div>
            <div className="cinema-screen">
              {failed ? (
                <div className="cinema-missing">
                  <FaPlay />
                  <p>This video is not available yet.</p>
                </div>
              ) : (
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

          <aside className="playlist">
            <div className="playlist-head">
              <h3>Playlist</h3>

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