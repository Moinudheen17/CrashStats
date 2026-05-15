import React, { useState } from 'react';
import axios from 'axios';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../styles/theme';

function Login({ onLogin }) {
  const { isDarkMode } = useTheme();
  const currentTheme = getTheme(isDarkMode);

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/login', formData);
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      onLogin(user);
    } catch (err) {
      setError('Invalid login credentials');
    }
  };

  // Get styles with current theme
  const loginStyles = getStyles(currentTheme);

  return (
    <div style={loginStyles.pageContainer}>
      <div style={loginStyles.formSection}>
        <div style={loginStyles.formCard}>
          <div style={loginStyles.logoContainer}>
            <div style={loginStyles.logo}>CrashStats</div>
            <div style={loginStyles.tagline}>Accident Tracking System</div>
          </div>

          <h2 style={loginStyles.title}>Welcome Back</h2>
          <p style={loginStyles.subtitle}>Sign in to your account to continue</p>

          {error && <div style={loginStyles.errorMessage}>{error}</div>}

          <form onSubmit={handleSubmit} style={loginStyles.form}>
            <div style={loginStyles.formGroup}>
              <label style={loginStyles.label}>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                style={loginStyles.input}
              />
            </div>

            <div style={loginStyles.formGroup}>
              <label style={loginStyles.label}>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                style={loginStyles.input}
              />
            </div>

            <button type="submit" style={loginStyles.button}>
              Sign In
            </button>
          </form>

          <div style={loginStyles.footer}>
            <p style={loginStyles.footerText}>
              CrashStats © {new Date().getFullYear()} | All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Define styles as a function that takes the current theme
const getStyles = (theme) => ({
  pageContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: theme.colors.background.default,
    color: theme.colors.text.primary,
  },
  formSection: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 20px',
    width: '100%',
    maxWidth: '500px',
  },
  formCard: {
    width: '100%',
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.large,
    boxShadow: theme.shadows.medium,
    padding: '40px',
  },
  logoContainer: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  logo: {
    fontSize: '28px',
    fontWeight: 700,
    color: theme.colors.primary,
    letterSpacing: '0.5px',
  },
  tagline: {
    fontSize: '14px',
    color: theme.colors.text.secondary,
    marginTop: '5px',
  },
  title: {
    fontSize: '24px',
    fontWeight: 600,
    color: theme.colors.text.primary,
    marginBottom: '8px',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: '16px',
    color: theme.colors.text.secondary,
    marginBottom: '24px',
    textAlign: 'center',
  },
  errorMessage: {
    backgroundColor: theme.type === 'dark' ? 'rgba(244, 67, 54, 0.2)' : 'rgba(244, 67, 54, 0.1)',
    color: theme.colors.error,
    padding: '12px 16px',
    borderRadius: theme.borderRadius.medium,
    fontSize: '14px',
    marginBottom: '20px',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '14px',
    fontWeight: 500,
    color: theme.colors.text.primary,
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: theme.borderRadius.medium,
    border: `1px solid ${theme.colors.border}`,
    backgroundColor: theme.type === 'dark' ? theme.colors.background.dark : theme.colors.background.paper,
    color: theme.colors.text.primary,
    fontSize: '16px',
    transition: 'border-color 0.3s, box-shadow 0.3s',
    outline: 'none',
  },
  button: {
    width: '100%',
    padding: '14px',
    backgroundColor: theme.colors.primary,
    color: 'white',
    border: 'none',
    borderRadius: theme.borderRadius.medium,
    fontSize: '16px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background-color 0.3s, transform 0.2s',
    marginTop: '10px',
  },
  footer: {
    marginTop: '40px',
    textAlign: 'center',
  },
  footerText: {
    fontSize: '14px',
    color: theme.colors.text.secondary,
  },
});

export default Login;

