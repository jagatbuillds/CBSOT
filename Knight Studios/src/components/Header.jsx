import { useState } from "react";
import { imageUrl } from "../assets.js";

const links = [
  ["Home", "#home"], ["About", "#about"], ["Services", "#services"],
  ["Portfolio", "#portfolio"], ["Team", "#team"], ["Contact", "#contact"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="navbar wrap" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Knight Studios home">
          <img src={imageUrl("logo.png")} alt="Knight Studios" />
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "×" : "☰"}
        </button>
        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {links.map(([label, href]) => <li key={href}><a href={href} onClick={() => setMenuOpen(false)}>{label}</a></li>)}
        </ul>
      </nav>
    </header>
  );
}
