// src/pages/Home.jsx
// Home page: every module in the same order as the client's current website.
// Each module also has its own full page (linked from the menu and the footer).

import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

import HeroCarousel from "../components/HeroCarousel";
import ZakatSection from "../components/ZakatSection";
import ProgramsSection from "../components/ProgramsSection";
import ImpactSection from "../components/ImpactSection";
import TowerSection from "../components/TowerSection";
import DonorsSection from "../components/DonorsSection";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <>
      {/* 1. Banner slider */}
      <HeroCarousel />

      {/* 2. Your Zakat gives them breath (bank card) */}
      <ZakatSection />

      {/* 3. Our Specialized Programs (expanding cards) */}
      <ProgramsSection />
      <div className="home-more">
        <Link to="/programs" className="btn btn-dark">
          Explore all programs <FaArrowRight />
        </Link>
      </div>

      {/* 4. The Measurable Impact of Your Trust (animated counters) */}
      <ImpactSection />

      {/* 5. Surgical Tower (video) */}
      <TowerSection />

      {/* 6. Our Donors (scrolling logos) */}
      <DonorsSection />

      {/* 7. Get in Touch (contact cards + WhatsApp) */}
      <ContactSection />
    </>
  );
}