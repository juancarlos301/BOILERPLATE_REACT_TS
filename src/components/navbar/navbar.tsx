import { useState } from "react";
import { Link, useLocation } from "react-router";
import "./navbar.css";

const pages = [
  { title: "Categories", route: "/categories", icon: "📂" },
  { title: "Exercises", route: "/exercises", icon: "💪" },
  { title: "Training", route: "/training", icon: "🏋️" },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="futuristic-navbar">
      <div className="navbar-container">
        {/* Logo futurista */}
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">
            <div className="logo-glow"></div>
            <span className="logo-text">T</span>
          </div>
          <span className="logo-title gradient-text">Tannius</span>
        </Link>

        {/* Navegación desktop */}
        <div className="navbar-links">
          {pages.map((page) => (
            <Link
              key={page.title}
              to={page.route}
              className={`navbar-link ${
                location.pathname === page.route ? "active" : ""
              }`}
            >
              <span className="link-icon">{page.icon}</span>
              <span className="link-text">{page.title}</span>
            </Link>
          ))}
        </div>

        {/* Botón de menú móvil */}
        <button
          className={`mobile-menu-btn ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Menú móvil */}
        <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
          <div className="mobile-menu-content">
            {pages.map((page) => (
              <Link
                key={page.title}
                to={page.route}
                className={`mobile-link ${
                  location.pathname === page.route ? "active" : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="link-icon">{page.icon}</span>
                <span className="link-text">{page.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
