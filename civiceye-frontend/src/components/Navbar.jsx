import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';


// Mock auth state. In a real app, you'd get this from context or state management.
const isAuthenticated = false; // Change to true to see logged-in view
const user = { name: 'Sujan' }; // Mock user

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // In a real app: clear auth token, clear user context
    console.log('Logging out...');
    navigate('/login');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <Link to="/" className={styles.navLogo}>
          {/* <img src={logo} alt="CivicEye Logo" className={styles.logoImage} /> */}
          CivicEye
        </Link>
        
        <ul className={styles.navMenu}>
          {isAuthenticated ? (
            <>
              <li className={styles.navItem}>
                <Link to="/" className={styles.navLink}>Home</Link>
              </li>
              <li className={styles.navItem}>
                <Link to="/myreports" className={styles.navLink}>My Reports</Link>
              </li>
              <li className={styles.navItem}>
                <Link to="/report" className={styles.navLinkCta}>Add Report</Link>
              </li>
              <li className={styles.navItem}>
                <button onClick={handleLogout} className={styles.navButton}>
                  Logout ({user.name})
                </button>
              </li>
            </>
          ) : (
            <>
              <li className={styles.navItem}>
                <Link to="/login" className={styles.navLink}>Login</Link>
              </li>
              <li className={styles.navItem}>
                <Link to="/register" className={styles.navLinkCta}>Create Account</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;