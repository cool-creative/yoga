import styles from '../css/Footer.module.css';
import Appear from './Appear';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.grid}>
          <Appear className={styles.brandCol}>
            <div className={styles.logoArea}>
              <div className={styles.logoIcon}></div>
              <div className={styles.logoText}>FlexiZen</div>
            </div>
            <div className={styles.socials}>
              <a href="#" className={styles.socialIcon}>T</a>
              <a href="#" className={styles.socialIcon}>I</a>
              <a href="#" className={styles.socialIcon}>F</a>
              <a href="#" className={styles.socialIcon}>Y</a>
            </div>
          </Appear>

          <Appear className={styles.contactCol} delay={0.1}>
            <div className={styles.contactLabel}>Have a question or feedback? Reach out to us.</div>
            <a href="mailto:support@flexizen.com" className={styles.email}>support@flexizen.com</a>
            <div className={styles.contactLabel}>Give us a call</div>
            <a href="tel:+1234567890" className={styles.phone}>+1 234 567 890</a>
          </Appear>

          <Appear className={styles.linksCol} delay={0.2}>
            <h4 className={styles.linksTitle}>Resources</h4>
            <a href="#">Wellness Tips</a>
            <a href="#">Yoga Dictionary</a>
            <a href="#">Guided Challenges</a>
            <a href="#">Meditation Technique</a>
          </Appear>

          <Appear className={styles.linksCol} delay={0.3}>
            <h4 className={styles.linksTitle}>Support</h4>
            <a href="#">FAQs</a>
            <a href="#">Contact Us</a>
            <a href="#">Help Center</a>
            <a href="#">Testimonials</a>
          </Appear>
        </div>

        <Appear className={styles.bottomBar} delay={0.2}>
          <div className={styles.navLinks}>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#classes">Classes</a>
            <a href="#programs">Programs</a>
            <a href="#community">Community</a>
          </div>
          <div className={styles.copyright}>
            Copyright 2026. All Rights Reserved.
          </div>
          <div className={styles.legal}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="https://instagram.com/shani.develops">Contact Developer</a>
          </div>
        </Appear>
      </div>
    </footer>
  );
}
