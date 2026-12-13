import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import favIcon from './imgs/favIcon.png';
import './Portfolio.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  function handleToggleMenu() {
    if (menuOpen) {
      setMenuOpen(false);
    } else {
      setMenuOpen(true);
    }
  }

  function handleCloseMenu() {
    setMenuOpen(false);
  }

  function handleSectionClick(e, hash) {
    e.preventDefault();
    const id = hash.replace('#', '');
    handleCloseMenu();

    if (pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const targetElement = document.getElementById(id);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const targetElement = document.getElementById(id);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
      window.history.replaceState(null, '', hash);
    }
  }

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Main navigation">
        <Link to="/" className="nav-brand" onClick={handleCloseMenu}>
          <img src={favIcon} alt="Olaide Akinbode" className="nav-avatar" />
          <span>Olaide Akinbode</span>
        </Link>

        <div className="nav-links">
          <a href="/#about" onClick={(e) => handleSectionClick(e, '#about')}>
            About
          </a>
          <a href="/#projects" onClick={(e) => handleSectionClick(e, '#projects')}>
            Projects
          </a>
          <a href="/#experience" onClick={(e) => handleSectionClick(e, '#experience')}>
            Experience
          </a>
          <a href="/#skills" onClick={(e) => handleSectionClick(e, '#skills')}>
            Skills
          </a>
          <a
            href="/#contact"
            onClick={(e) => handleSectionClick(e, '#contact')}
            className="btn-nav-contact"
          >
            Contact Me →
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={handleToggleMenu}
        >
          <span className={menuOpen ? 'hamburger-line open' : 'hamburger-line'} />
          <span className={menuOpen ? 'hamburger-line open' : 'hamburger-line'} />
          <span className={menuOpen ? 'hamburger-line open' : 'hamburger-line'} />
        </button>
      </nav>

      <div className={menuOpen ? 'mobile-drawer open' : 'mobile-drawer'}>
        <div className="mobile-drawer-links">
          <a href="/#about" onClick={(e) => handleSectionClick(e, '#about')}>
            About
          </a>
          <a href="/#projects" onClick={(e) => handleSectionClick(e, '#projects')}>
            Projects
          </a>
          <a href="/#experience" onClick={(e) => handleSectionClick(e, '#experience')}>
            Experience
          </a>
          <a href="/#skills" onClick={(e) => handleSectionClick(e, '#skills')}>
            Skills
          </a>
          <a
            href="/#contact"
            onClick={(e) => handleSectionClick(e, '#contact')}
            className="mobile-drawer-cta"
          >
            Contact Me →
          </a>
        </div>
      </div>
    </header>
  );
}