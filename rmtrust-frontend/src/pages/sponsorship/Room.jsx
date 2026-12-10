// src/pages/sponsorship/Room.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaBed,
  FaLungs,
  FaLightbulb,
  FaTemperatureHalf,
  FaKitMedical,
  FaShower,
} from "react-icons/fa6";

const items = [
  { id: "bed", icon: <FaBed />, name: "Bed and mattress", text: "A clean, comfortable bed for every patient.", price: 45000 },
  { id: "oxygen", icon: <FaLungs />, name: "Oxygen supply", text: "Oxygen outlet and equipment at the bedside.", price: 60000 },
  { id: "light", icon: <FaLightbulb />, name: "Lighting and wiring", text: "Safe, bright lighting for patients and staff.", price: 20000 },
  { id: "ac", icon: <FaTemperatureHalf />, name: "Air conditioning", text: "Cooling for patients in the heat of Lahore.", price: 80000 },
  { id: "cabinet", icon: <FaKitMedical />, name: "Medical cabinet", text: "Storage for medicines and supplies in the room.", price: 25000 },
  { id: "bath", icon: <FaShower />, name: "Attached bathroom", text: "A private, accessible bathroom for the patient.", price: 70000 },
];

export default function Room() {
  const [selected, setSelected] = useState([]);

  const toggle = (id) => {
    setSelected((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
    );
  };

  const allSelected = selected.length === items.length;
  const toggleAll = () => {
    setSelected(allSelected ? [] : items.map((i) => i.id));
  };

  const total = items
    .filter((i) => selected.includes(i.id))
    .reduce((sum, i) => sum + i.price, 0);

  return (
    <>
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Sponsorship / Room</span>
          <h1 className="display">Furnish a room, one item at a time.</h1>
          <p>
            Fund a single item or the whole room. Every piece you sponsor makes a
            patient&apos;s stay safer and more comfortable, free of cost.
          </p>
        </div>
      </header>

      <section className="block">
        <div className="block-wrap room-grid">
          <div>
            <span className="eyebrow">Build the room</span>
            <h2 className="block-title">Tick what you want to give.</h2>

            <div className="room-list">
              {items.map((item) => {
                const on = selected.includes(item.id);
                return (
                  <button
                    key={item.id}
                    className={`room-row ${on ? "on" : ""}`}
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => toggle(item.id)}
                  >
                    <span className="room-check">{on && <FaCheck />}</span>
                    <span className="room-icon">{item.icon}</span>
                    <span className="room-info">
                      <strong>{item.name}</strong>
                      <span>{item.text}</span>
                    </span>
                    <span className="room-price">Rs {item.price.toLocaleString("en-US")}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="room-plan">
            <span className="room-plan-title">Room blueprint</span>

            <div className="blueprint">
              {items.map((item) => (
                <button
                  key={item.id}
                  className={`blueprint-tile ${selected.includes(item.id) ? "on" : ""}`}
                  onClick={() => toggle(item.id)}
                  aria-label={item.name}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </button>
              ))}
            </div>

            <div className="room-progress" aria-hidden="true">
              <span style={{ width: `${(selected.length / items.length) * 100}%` }} />
            </div>
            <p className="room-count">
              {selected.length} of {items.length} items funded
            </p>

            <div className="room-total">
              <span>Your gift</span>
              <strong>Rs {total.toLocaleString("en-US")}</strong>
            </div>

            <button className="btn btn-outline room-all" onClick={toggleAll}>
              {allSelected ? "Clear the room" : "Sponsor the whole room"}
            </button>

            <Link
              to="/bank-details"
              className={`btn btn-coral ${selected.length === 0 ? "disabled" : ""}`}
              aria-disabled={selected.length === 0}
              onClick={(e) => selected.length === 0 && e.preventDefault()}
            >
              Donate now <FaArrowRight />
            </Link>
          </aside>
        </div>
      </section>

      <section className="block related-block">
        <div className="block-wrap">
          <span className="eyebrow">More ways to sponsor</span>
          <div className="related">
            <Link to="/sponsorship/machinery">
              Machinery <FaArrowRight />
            </Link>
            <Link to="/sponsorship/wards">
              Wards <FaArrowRight />
            </Link>
            <Link to="/health/surgical-tower">
              Surgical Tower <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}