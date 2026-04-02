import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.divider}></div>
      <div className={styles.container}>
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Company</h4>
          <ul className={styles.linkList}>
            <li><a href="#home">Home</a></li>
            <li><a href="#studio">Studio</a></li>
            <li><a href="#services">Service</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Terms & Policies</h4>
          <ul className={styles.linkList}>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
            <li><a href="#explore">Explore</a></li>
            <li><a href="#accessibility">Accessibility</a></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Follow Us</h4>
          <ul className={styles.linkList}>
            <li><a href="#instagram" target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href="#linkedin" target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href="#youtube" target="_blank" rel="noreferrer">Youtube</a></li>
            <li><a href="#twitter" target="_blank" rel="noreferrer">Twitter</a></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Terms & Policies</h4>
          <address className={styles.address}>
            <p>1498w Fluton ste, STE</p>
            <p>2D Chicago, IL 63867.</p>
            <br />
            <p>(123) 456789000</p>
            <br />
            <p>
              <a href="mailto:info@elementum.com">info@elementum.com</a>
            </p>
          </address>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
