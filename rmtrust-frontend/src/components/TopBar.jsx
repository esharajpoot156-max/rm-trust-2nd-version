// src/components/TopBar.jsx
// Green strip at the very top: phone number on one side, social icons on the other.

import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaPhone } from "react-icons/fa6";
import { contactInfo, socialLinks } from "../data/navData";

// Map each social name (from navData.js) to its icon
const iconMap = {
  Facebook: <FaFacebookF />,
  Instagram: <FaInstagram />,
  LinkedIn: <FaLinkedinIn />,
  X: <FaXTwitter />,
};

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        {/* Phone number (tap to call on mobile) */}
        <a href={contactInfo.phoneLink} className="topbar-phone">
          <FaPhone /> <span>Call us: {contactInfo.phone}</span>
        </a>

        {/* Social icons, each opens in a new tab */}
        <div className="topbar-social">
          {socialLinks.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
            >
              {iconMap[item.name]}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}