import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} id="navbar">
        <nav className={styles.navInner}>
          <a href="#" className={styles.logo}>
            <div className={styles.logoIcon}><i className="fas fa-brain"></i></div>
            <div className={styles.logoText}>
              <span className={styles.logoName}>MindCare</span>
              <span className={styles.logoTagline}>Psychological Services</span>
            </div>
          </a>

          <ul className={styles.navLinks}>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#testimonials">Reviews</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact" className={styles.navCta}><i className="fas fa-calendar-check"></i> Book Appointment</a></li>
          </ul>

          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open menu"
          >
            <span className={menuOpen ? styles.open1 : ''}></span>
            <span className={menuOpen ? styles.open2 : ''}></span>
            <span className={menuOpen ? styles.open3 : ''}></span>
          </button>
        </nav>
      </header>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#testimonials" onClick={closeMenu}>Reviews</a>
        <a href="#faq" onClick={closeMenu}>FAQ</a>
        <a href="#contact" onClick={closeMenu}><i className="fas fa-calendar-check"></i> Book Appointment</a>
      </div>
    </>
  );
}
