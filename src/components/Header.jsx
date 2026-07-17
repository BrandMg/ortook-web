import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

const NAV_LINKS = [
  { label: "Inicio", to: "/" },
  { label: "Nuestros productos", to: "/productos" },
  { label: "Personaliza", to: "/personaliza" },
  { label: "Blog", to: "/blog" },
  { label: "Contacto", to: "/contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__inner container">
        <NavLink to="/" className="header__logo" onClick={() => setOpen(false)}>
          <span className="header__logo-mark" aria-hidden="true">OK</span>
          <span className="header__logo-text">
            ortook
            <span className="header__logo-tag">calzado ortopédico</span>
          </span>
        </NavLink>

        <button
          className="header__toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">Abrir menú</span>
          <span className="header__toggle-bar" />
          <span className="header__toggle-bar" />
          <span className="header__toggle-bar" />
        </button>

        <nav id="primary-nav" className={`header__nav ${open ? "is-open" : ""}`}>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => `header__link ${isActive ? "is-active" : ""}`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
