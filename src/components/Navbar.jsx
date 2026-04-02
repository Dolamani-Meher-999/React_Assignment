import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <div className={styles.logo}>Elementum</div>

        <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ''}`}>
          {['Home', 'Studio', 'Services', 'Contact', 'FAQs'].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className={styles.navLink} onClick={() => setMenuOpen(false)}>
                {item}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.rightSlot}>
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ''}`}></span>
            <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ''}`}></span>
            <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ''}`}></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
