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
      <HeroCarousel />
      <ZakatSection />

      <ProgramsSection />
      <div className="home-more">
        <Link to="/programs" className="btn btn-dark">
          Explore all programs <FaArrowRight />
        </Link>
      </div>

      <ImpactSection />
      <TowerSection />
      <DonorsSection />
      <ContactSection />
    </>
  );
}