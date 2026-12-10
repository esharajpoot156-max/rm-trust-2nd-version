// src/data/navData.js
// Single source of truth for the website menu and page routes.
// Navbar, footer and App routes will all use this file.

export const navLinks = [
  // Simple link (no dropdown)
  { label: "Home", path: "/" },

  {
    label: "About Us",
    children: [
      { label: "Introduction", path: "/about/introduction" },
      { label: "Our Journey", path: "/about/our-journey" },
      { label: "Mission & Vision", path: "/about/mission-vision" },
      { label: "Certification and Exemptions", path: "/about/certification" },
    ],
  },

  {
    label: "Health Services",
    children: [
      { label: "Thalassemia", path: "/health/thalassemia" },
      { label: "Hemophilia", path: "/health/hemophilia" },
      { label: "Blood Disorders", path: "/health/blood-disorders" },
      { label: "Surgical Tower", path: "/health/surgical-tower" },
      { label: "Departments", path: "/health/departments" },
    ],
  },

  {
    label: "Welfare Services",
    children: [
      { label: "Food Project", path: "/welfare/food-project" },
      { label: "Water Project", path: "/welfare/water-project" },
      { label: "Qurbani", path: "/welfare/qurbani" },
      { label: "Disaster", path: "/welfare/disaster" },
      { label: "Education", path: "/welfare/education" },
    ],
  },

  {
    label: "Sponsorship",
    children: [
      { label: "Machinery", path: "/sponsorship/machinery" },
      { label: "Wards", path: "/sponsorship/wards" },
      { label: "Room", path: "/sponsorship/room" },
    ],
  },

  {
    label: "Get Involved",
    children: [
      { label: "Be a Blood Donor", path: "/get-involved/blood-donor" },
      { label: "Be a Financial Donor", path: "/get-involved/financial-donor" },
      { label: "Be a Volunteer", path: "/get-involved/volunteer" },
    ],
  },

  { label: "Bank Details", path: "/bank-details" },

  {
    label: "Media",
    children: [
      { label: "Gallery", path: "/media/gallery" },
      { label: "Video", path: "/media/video" },
    ],
  },

  { label: "Contact", path: "/contact" },
];

// Top bar contact info (from the requirements doc)
export const contactInfo = {
  phone: "042 37412239",
  phoneLink: "tel:+924237412239",
  email: "info@rmtrust.org",
  address: "239, H Block Gulshan-e-Ravi, Lahore",
};

// Social media links (replace "#" with the real URLs later)
export const socialLinks = [
  { name: "Facebook", url: "#" },
  { name: "Instagram", url: "#" },
  { name: "LinkedIn", url: "#" },
  { name: "X", url: "#" },
];