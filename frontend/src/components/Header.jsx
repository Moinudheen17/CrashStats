import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../styles/theme';
import NotificationBell from './NotificationBell';
import AnimatedLogo from './AnimatedLogo';

function Header({ user, onLogout, onLoginClick, onRegisterClick, onDashboardClick, onNotificationClick, themeToggle, onNavigate }) {
  const { isDarkMode } = useTheme();
  const currentTheme = getTheme(isDarkMode);

  // Get styles with current theme
  const headerStyles = getStyles(currentTheme);

  return (
    <header style={headerStyles.header}>
      <div style={headerStyles.container}>
        <div style={headerStyles.logoContainer}>
          <AnimatedLogo />
          <span style={headerStyles.tagline}>Accident Tracking System</span>
        </div>

        <nav style={headerStyles.nav}>
          <div style={headerStyles.themeToggleContainer}>
            {themeToggle}
          </div>

          {user ? (
            <div style={headerStyles.userSection}>
              <button
                onClick={() => onNavigate && onNavigate('home')}
                style={headerStyles.navButton}
              >
                Home
              </button>
              <button
                onClick={() => onNavigate && onNavigate('form')}
                style={headerStyles.navButton}
              >
                Report
              </button>
              <button
                onClick={onDashboardClick}
                style={headerStyles.navButton}
              >
                Dashboard
              </button>
              <NotificationBell onClick={onNotificationClick} />
              <span style={headerStyles.welcome}>Welcome, {user.username}</span>
              <button
                onClick={onLogout}
                style={headerStyles.logoutButton}
              >
                Logout
              </button>
            </div>
          ) : (
            <div style={headerStyles.authLinks}>
              <button
                onClick={onLoginClick}
                style={headerStyles.authButton}
              >
                Login
              </button>
              <button
                onClick={onRegisterClick}
                style={headerStyles.authButton}
              >
                Register
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

// Define styles as a function that takes the current theme
const getStyles = (theme) => ({
  header: {
    background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
    color: 'white',
    padding: '1rem 0',
    boxShadow: theme.shadows.medium,
    borderBottom: `1px solid ${theme.type === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.1)'}`,
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: {
    display: 'flex',
    flexDirection: 'column',
  },
  logo: {
    fontSize: '1.8rem',
    fontWeight: 700,
    margin: 0,
    letterSpacing: '0.5px',
  },
  tagline: {
    fontSize: '0.9rem',
    opacity: 0.8,
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  themeToggleContainer: {
    display: 'flex',
    alignItems: 'center',
    marginRight: '10px',
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  welcome: {
    fontSize: '0.9rem',
  },
  navButton: {
    backgroundColor: theme.type === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.2)',
    color: 'white',
    border: theme.type === 'dark' ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid rgba(255, 255, 255, 0.3)',
    padding: '0.5rem 1rem',
    borderRadius: theme.borderRadius.medium,
    cursor: 'pointer',
    transition: theme.transitions.default,
    fontSize: '0.9rem',
    fontWeight: 500,
    boxShadow: theme.shadows.small,
  },
  logoutButton: {
    backgroundColor: theme.type === 'dark' ? 'rgba(244, 67, 54, 0.2)' : 'rgba(211, 47, 47, 0.1)',
    color: 'white',
    border: theme.type === 'dark' ? '1px solid rgba(244, 67, 54, 0.4)' : '1px solid rgba(211, 47, 47, 0.3)',
    padding: '0.5rem 1rem',
    borderRadius: theme.borderRadius.medium,
    cursor: 'pointer',
    transition: theme.transitions.default,
    fontSize: '0.9rem',
  },
  authLinks: {
    display: 'flex',
    gap: '1rem',
  },
  authButton: {
    backgroundColor: theme.type === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.15)',
    color: 'white',
    border: theme.type === 'dark' ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid rgba(255, 255, 255, 0.3)',
    padding: '0.5rem 1rem',
    borderRadius: theme.borderRadius.medium,
    cursor: 'pointer',
    transition: theme.transitions.default,
    fontSize: '0.9rem',
    fontWeight: 500,
    boxShadow: theme.shadows.small,
  },
});

export default Header;
