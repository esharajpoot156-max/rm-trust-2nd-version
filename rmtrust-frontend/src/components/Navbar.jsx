// src/components/Navbar.jsx
// Sticky header: logo (with clean institutional lockup fallback), menu with click-to-open dropdowns,
// Donate Now button, and a hamburger menu on mobile.

import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaChevronDown, FaHeart, FaBars, FaXmark } from "react-icons/fa6";
import { navLinks } from "../data/navData";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null); // label of the open dropdown
  const [mobileOpen, setMobileOpen] = useState(false); // hamburger menu state
  const [logoError, setLogoError] = useState(false); // fallback if /img/logo.png is missing
  const navRef = useRef(null);
  const location = useLocation();

  // Close every menu whenever the page (route) changes
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  // Close the dropdown when the user clicks outside the navbar
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Open/close one dropdown (clicking an open one closes it)
  const toggleMenu = (label) => {
    setOpenMenu(openMenu === label ? null : label);
  };

  // A parent menu is "active" when the current page is one of its children
  const isParentActive = (item) =>
    item.children?.some((child) => location.pathname === child.path);

  return (
    <header className="header" ref={navRef}>
      <div className="header-inner">
        {/* Logo: click goes to the home page and scrolls to top */}
        <Link
          to="/"
          className="logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          {logoError ? (
            <span className="brand-lockup">
              <span className="brand-mark">RM</span>
              <span className="brand-name">
                Riaz Mansoor <span>Trust</span>
              </span>
            </span>
          ) : (
            <img
              src="/img/logo.png"
              alt="Riaz Mansoor Trust"
              onError={() => setLogoError(true)}
            />
          )}
        </Link>

        {/* Hamburger button (visible on mobile only) */}
        <button
          className="hamburger"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <FaXmark /> : <FaBars />}
        </button>

        {/* Menu + Donate button */}
        <nav className={`nav ${mobileOpen ? "open" : ""}`}>
          <ul className="nav-list">
            {navLinks.map((item) =>
              item.children ? (
                // ----- Menu item WITH a dropdown -----
                <li
                  key={item.label}
                  className={`nav-item has-dropdown ${
                    openMenu === item.label ? "open" : ""
                  } ${isParentActive(item) ? "active" : ""}`}
                >
                  <button
                    className="nav-link"
                    onClick={() => toggleMenu(item.label)}
                    aria-expanded={openMenu === item.label}
                  >
                    {item.label}
                    <FaChevronDown className="arrow" />
                  </button>

                  <ul className="dropdown">
                    {item.children.map((child) => (
                      <li key={child.path}>
                        <NavLink
                          to={child.path}
                          className={({ isActive }) =>
                            isActive ? "active-sub" : ""
                          }
                        >
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                // ----- Simple menu item (no dropdown) -----
                <li key={item.label} className="nav-item">
                  <NavLink
                    to={item.path}
                    end
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>

          {/* Red Donate Now button with heart icon */}
          <Link to="/bank-details" className="donate-btn">
            <FaHeart /> Donate Now
          </Link>
        </nav>
      </div>
    </header>
  );
}