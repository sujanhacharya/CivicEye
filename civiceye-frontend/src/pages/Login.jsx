import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import styles from './Login.module.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axiosInstance.post('/api/auth/login', { email, password });
      localStorage.setItem('authToken', response.data.token);
      navigate('/');
    } catch (err) {
      console.error('Login failed:', err);
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  const handleGoogleLogin = () => {
    // This would trigger the Google OAuth flow
    console.log('Logging in with Google...');
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginContainer}>
        <h1 className={styles.appName}>CivicEye</h1>
        <p className={styles.slogan}>
          Report. Track. Resolve. Together for a better city.
        </p>
        
        <form onSubmit={handleLogin} className={styles.loginForm}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button type="submit" className={styles.loginButton}>
            Login
          </button>
        </form>

        <div className={styles.divider}>or</div>

        <button 
          onClick={handleGoogleLogin} 
          className={`${styles.loginButton} ${styles.googleButton}`}
        >
          {/* Add Google Icon here */}
          Login with Google
        </button>

        <p className={styles.signupLink}>
          Don't have an account? <Link to="/register">Create an Account</Link>
        </p>

        <footer className={styles.loginFooter}>
          Empowering citizens with transparency.
        </footer>
      </div>
    </div>
  );
};

export default Login;