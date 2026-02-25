import { useState } from "react";
import logoImg from "../assets/logo.png";

const links = [
  { href: "#menu", label: "Меню" },
  { href: "#atmosphere", label: "Атмосфера" },
  { href: "#contact", label: "Контакти" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav id="nav">
        <a href="#" className="nav-logo">
          <img src={logoImg} alt="Masía Can Martí" className="nav-logo-img" />
        </a>
        <ul className="nav-links">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="nav-burger"
          aria-expanded={menuOpen}
          aria-label="Відкрити меню"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
        <a href="#reserve" className="nav-reserve">
          Резервація
        </a>
      </nav>
      <div
        className={`nav-overlay ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        {links.map(({ href, label }) => (
          <a key={href} href={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
        <a href="#reserve" className="nav-reserve" onClick={closeMenu}>
          Резервація
        </a>
      </div>
    </>
  );
}
