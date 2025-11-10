import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <p>© 2025 CivicEye – Built for transparent communities.</p>
        <div className={styles.socialLinks}>
          {/* Add social media icons here if you want */}
          <a href="#" className={styles.socialLink}>Twitter</a>
          <a href="#" className={styles.socialLink}>Facebook</a>
          <a href="#" className={styles.socialLink}>Instagram</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;