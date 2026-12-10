// src/components/Layout.jsx
// Shared layout: TopBar + Navbar on top, page content in the middle, Footer at the bottom,
// scroll progress indicator, back-to-top control, and the floating WhatsApp button on every page.

import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa6";
import TopBar from "./TopBar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

export default function Layout() {
  const { pathname } = useLocation();
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  // Scroll to the top every time the user opens a new page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  // Track scroll position for sticky header shadow, reading progress bar, and back-to-top button
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      setScrollPct(pct);
      setShowTop(y > 360);
      document.body.classList.toggle("scrolled", y > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.body.classList.remove("scrolled");
    };
  }, [pathname]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollPct / 100})` }} />
      </div>

      <TopBar />
      <Navbar />

      {/* The current page appears here */}
      <main key={pathname} className="page-enter">
        <Outlet />
      </main>

      <Footer />

      {/* Back to top button */}
      <button
        type="button"
        className={`to-top ${showTop ? "show" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <FaArrowUp />
      </button>

      {/* Floating WhatsApp button (fixed at the bottom right) */}
      <WhatsAppButton />
    </>
  );
}