"use client";

import { useState } from 'react';
import styles from '../css/Header.module.css';
import Appear from './Appear';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <Appear className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <div className={styles.logoArea}>
          <div className={styles.logoIcon}></div>
          <div className={styles.logoText}>FlexiZen</div>
        </div>
        
        <nav className={styles.nav}>
          <a href="#home">Home</a>
          <a href="#classes">Classes</a>
          <a href="#programs">Programs</a>
          <a href="#community">Community</a>
        </nav>

        {/* <div className={styles.authArea}>
          <button className={styles.btnSignIn}>Sign In</button>
        </div>
         */}
        {/* Mobile Menu Button */}
        <button 
          className={styles.menuButton} 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.hamburger} ${isMenuOpen ? styles.open : ''}`}></span>
        </button>
      </Appear>

      {/* Mobile Dropdown */}
      <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.open : ''}`}>
        <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
        <a href="#classes" onClick={() => setIsMenuOpen(false)}>Classes</a>
        <a href="#programs" onClick={() => setIsMenuOpen(false)}>Programs</a>
        <a href="#community" onClick={() => setIsMenuOpen(false)}>Community</a>
        {/* <button className={styles.btnSignInMobile}>Sign In</button> */}
      </div>
    </header>
  );
}
