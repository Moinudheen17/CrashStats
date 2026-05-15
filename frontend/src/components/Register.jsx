import React, { useState } from 'react';
import axios from 'axios';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../styles/theme';

function Register({ onRegister }) {
  const { isDarkMode } = useTheme();
  const currentTheme = getTheme(isDarkMode);

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/register', formData);
      setMessage('User registered successfully!');
      onRegister(); // Redirect to login
    } catch (err) {
      setError('Registration failed. Try a different email.');
    }
  };

  // Get styles with current theme
  const registerStyles = getStyles(currentTheme);

  return (
    <div style={registerStyles.pageContainer}>
      <div style={registerStyles.formSection}>
        <div style={registerStyles.formCard}>
          <div style={registerStyles.logoContainer}>
            <div style={registerStyles.logo}>CrashStats</div>
            <div style={registerStyles.tagline}>Accident Tracking System</div>
          </div>

          <h2 style={registerStyles.title}>Create Account</h2>
          <p style={registerStyles.subtitle}>Sign up to start tracking accidents</p>

          {message && <div style={registerStyles.successMessage}>{message}</div>}
          {error && <div style={registerStyles.errorMessage}>{error}</div>}

          <form onSubmit={handleSubmit} style={registerStyles.form}>
            <div style={registerStyles.formGroup}>
              <label style={registerStyles.label}>Username</label>
              <input
                type="text"
                name="username"
                placeholder="Choose a username"
                value={formData.username}
                onChange={handleChange}
                required
                style={registerStyles.input}
              />
            </div>

            <div style={registerStyles.formGroup}>
              <label style={registerStyles.label}>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                style={registerStyles.input}
              />
            </div>

            <div style={registerStyles.formGroup}>
              <label style={registerStyles.label}>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
                style={registerStyles.input}
              />
              <p style={registerStyles.passwordHint}>Password should be at least 6 characters</p>
            </div>

            <button type="submit" style={registerStyles.button}>
              Create Account
            </button>
          </form>

          <div style={registerStyles.footer}>
            <p style={registerStyles.footerText}>
              By signing up, you agree to our Terms of Service and Privacy Policy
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
  successMessage: {
    backgroundColor: theme.type === 'dark' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(76, 175, 80, 0.1)',
    color: theme.colors.success,
    padding: '12px 16px',
    borderRadius: theme.borderRadius.medium,
    fontSize: '14px',
    marginBottom: '20px',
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
  passwordHint: {
    fontSize: '12px',
    color: theme.colors.text.secondary,
    marginTop: '4px',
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
    fontSize: '12px',
    color: theme.colors.text.secondary,
  },
});

export default Register;

