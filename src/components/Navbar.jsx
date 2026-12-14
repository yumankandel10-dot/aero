import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_SECTIONS, SYSTEM_INFO } from '../data/droneData';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__reticle" aria-hidden="true">
            +
          </span>
          <span className="navbar__wordmark">{SYSTEM_INFO.wordmark}</span>
          <span className="navbar__version font-terminal">{SYSTEM_INFO.version}</span>
        </Link>

        <nav className="navbar__links" aria-label="Primary System Sections">
          {NAV_SECTIONS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
            >
              <span className="navbar__code">{item.code}</span>
              <span className="navbar__sep" aria-hidden="true">
                —
              </span>
              <span className="navbar__label">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="navbar__status">
          <span className="navbar__phase-tag">AEROVISION V1.0</span>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close section menu' : 'Open section menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="navbar__mobile" aria-label="Mobile System Sections">
          {NAV_SECTIONS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={closeMenu}
              className={({ isActive }) =>
                `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
              }
            >
              <span className="navbar__code">{item.code}</span>
              <span aria-hidden="true">—</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
