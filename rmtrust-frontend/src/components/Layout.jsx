// src/components/Layout.jsx
// Shared layout: TopBar + Navbar on top, page content in the middle, Footer at the bottom,
// and the floating WhatsApp button on every page.
// Every page is rendered inside <Outlet />, so header and footer are written only once.

import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import TopBar from "./TopBar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

export default function Layout() {
  const { pathname } = useLocation();

  // Scroll to the top every time the user opens a new page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <TopBar />
      <Navbar />

      {/* The current page appears here */}
      <main>
        <Outlet />
      </main>

      <Footer />

      {/* Floating WhatsApp button (fixed at the bottom right) */}
      <WhatsAppButton />
    </>
  );
}