// src/App.jsx
// Defines all website routes. Every page is wrapped in <Layout />,
// so the TopBar, Navbar, Footer and WhatsApp button appear on every page automatically.

import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import { navLinks } from "./data/navData";

// ----- Main pages -----
import Home from "./pages/Home";
import BankDetails from "./pages/BankDetails";
import Contact from "./pages/Contact";
import About from "./pages/About";

// ----- Pages without a menu item -----
import Programs from "./pages/Programs";
import Impact from "./pages/Impact";
import Donors from "./pages/Donors";

// ----- Health Services -----
import Thalassemia from "./pages/health/Thalassemia";
import Hemophilia from "./pages/health/Hemophilia";
import BloodDisorders from "./pages/health/BloodDisorders";
import SurgicalTower from "./pages/health/SurgicalTower";
import Departments from "./pages/health/Departments";

// ----- Welfare Services -----
import FoodProject from "./pages/welfare/FoodProject";
import WaterProject from "./pages/welfare/WaterProject";
import Qurbani from "./pages/welfare/Qurbani";
import Disaster from "./pages/welfare/Disaster";
import Education from "./pages/welfare/Education";

// ----- Sponsorship -----
import Machinery from "./pages/sponsorship/Machinery";
import Wards from "./pages/sponsorship/Wards";
import Room from "./pages/sponsorship/Room";

// ----- Get Involved -----
import BloodDonor from "./pages/getinvolved/BloodDonor";
import FinancialDonor from "./pages/getinvolved/FinancialDonor";
import Volunteer from "./pages/getinvolved/Volunteer";

// ----- Media -----
import Gallery from "./pages/media/Gallery";
import Video from "./pages/media/Video";

// Pages that ARE in the menu (key = URL path from navData.js)
const realPages = {
  "/": <Home />,

  // About Us: one page, four sections (each link scrolls to its own section)
  "/about/introduction": <About />,
  "/about/our-journey": <About />,
  "/about/mission-vision": <About />,
  "/about/certification": <About />,

  // Health Services
  "/health/thalassemia": <Thalassemia />,
  "/health/hemophilia": <Hemophilia />,
  "/health/blood-disorders": <BloodDisorders />,
  "/health/surgical-tower": <SurgicalTower />,
  "/health/departments": <Departments />,

  // Welfare Services
  "/welfare/food-project": <FoodProject />,
  "/welfare/water-project": <WaterProject />,
  "/welfare/qurbani": <Qurbani />,
  "/welfare/disaster": <Disaster />,
  "/welfare/education": <Education />,

  // Sponsorship
  "/sponsorship/machinery": <Machinery />,
  "/sponsorship/wards": <Wards />,
  "/sponsorship/room": <Room />,

  // Get Involved
  "/get-involved/blood-donor": <BloodDonor />,
  "/get-involved/financial-donor": <FinancialDonor />,
  "/get-involved/volunteer": <Volunteer />,

  // Single pages
  "/bank-details": <BankDetails />,

  // Media
  "/media/gallery": <Gallery />,
  "/media/video": <Video />,

  "/contact": <Contact />,
};

// Pages that are NOT in the menu (linked from the footer and from buttons instead)
const extraPages = [
  { path: "/programs", element: <Programs /> },
  { path: "/impact", element: <Impact /> },
  { path: "/donors", element: <Donors /> },
];

// Flatten the menu (parents + dropdown children) into one list of pages
const allPages = navLinks.flatMap((item) =>
  item.children ? item.children : [item]
);

// Shown if a menu page has no real page yet, or the URL is unknown
function PlaceholderPage({ title }) {
  return (
    <section className="page-placeholder">
      <h1>{title}</h1>
      <p>This page is coming soon.</p>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Layout wraps every route below */}
      <Route element={<Layout />}>
        {/* Menu pages: use the real page if it exists, otherwise the placeholder */}
        {allPages.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={realPages[page.path] || <PlaceholderPage title={page.label} />}
          />
        ))}

        {/* Pages without a menu item */}
        {extraPages.map((page) => (
          <Route key={page.path} path={page.path} element={page.element} />
        ))}

        {/* Unknown URL */}
        <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
      </Route>
    </Routes>
  );
}