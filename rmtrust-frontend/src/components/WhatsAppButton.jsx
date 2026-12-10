// src/components/WhatsAppButton.jsx
// Floating WhatsApp button, fixed at the bottom right of every page.

import { FaWhatsapp } from "react-icons/fa6";

// TODO: confirm the trust's WhatsApp number (digits only, with country code).
// The same number is used in src/pages/Contact.jsx.
const WHATSAPP_NUMBER = "923305305305";

// Message that appears pre-filled in the chat
const GREETING = "Assalam o Alaikum, I would like to know more about Riaz Mansoor Trust.";

export default function WhatsAppButton() {
  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(GREETING)}`;

  return (
    <a
      href={link}
      className="wa-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <FaWhatsapp />
      {/* Label: slides out on hover (desktop only) */}
      <span className="wa-label">Chat with us</span>
    </a>
  );
}