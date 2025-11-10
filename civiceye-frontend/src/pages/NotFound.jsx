import React from 'react';
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

const NotFound = () => {
  return (
    <div className={styles.notFoundPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>404</h1>
        <p className={styles.subtitle}>Page Not Found</p>
        <p className={styles.message}>
          Sorry, the page you are looking for does not exist.
        </p> 
        {/* ^^^ This was the line with the error. It's now a </p> tag. */}
        <Link to="/">
          <button>Go Back Home</button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;