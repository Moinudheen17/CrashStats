import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../styles/theme';

function HomePage({ onNavigate }) {
  const { isDarkMode } = useTheme();
  const currentTheme = getTheme(isDarkMode);

  // Get styles with current theme
  const homeStyles = getStyles(currentTheme);

  return (
    <div style={homeStyles.container}>
      <div style={homeStyles.headerSection}>
        <h1 style={homeStyles.pageTitle}>Welcome to CrashStats</h1>
        <p style={homeStyles.pageSubtitle}>Your comprehensive accident tracking and analysis system</p>
      </div>

      <div style={homeStyles.cardsContainer}>
        <div 
          style={homeStyles.card}
          onClick={() => onNavigate('form')}
        >
          <div style={homeStyles.cardIcon}>📝</div>
          <h3 style={homeStyles.cardTitle}>Report Accident</h3>
          <p style={homeStyles.cardDescription}>
            Submit a new accident report with detailed information including location, severity, and more.
          </p>
          <button style={homeStyles.cardButton}>Go to Form</button>
        </div>

        <div 
          style={homeStyles.card}
          onClick={() => onNavigate('dashboard')}
        >
          <div style={homeStyles.cardIcon}>📊</div>
          <h3 style={homeStyles.cardTitle}>View Dashboard</h3>
          <p style={homeStyles.cardDescription}>
            Access comprehensive analytics, charts, and statistics about recorded accidents.
          </p>
          <button style={homeStyles.cardButton}>View Dashboard</button>
        </div>

        <div 
          style={homeStyles.card}
          onClick={() => onNavigate('list')}
        >
          <div style={homeStyles.cardIcon}>📋</div>
          <h3 style={homeStyles.cardTitle}>Accident Records</h3>
          <p style={homeStyles.cardDescription}>
            Browse and search through all recorded accident reports in the system.
          </p>
          <button style={homeStyles.cardButton}>View Records</button>
        </div>
      </div>

      <div style={homeStyles.infoSection}>
        <h2 style={homeStyles.infoTitle}>About CrashStats</h2>
        <p style={homeStyles.infoText}>
          CrashStats is a comprehensive accident tracking system designed to help organizations 
          record, analyze, and manage accident data efficiently. With powerful reporting tools 
          and intuitive interfaces, CrashStats makes it easy to maintain accurate records and 
          gain valuable insights from accident data.
        </p>
      </div>
    </div>
  );
}

// Define styles as a function that takes the current theme
const getStyles = (theme) => ({
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  headerSection: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  pageTitle: {
    fontSize: '2.5rem',
    fontWeight: 700,
    color: theme.colors.primary,
    marginBottom: '0.5rem',
  },
  pageSubtitle: {
    fontSize: '1.2rem',
    color: theme.colors.text.secondary,
    maxWidth: '700px',
    margin: '0 auto',
  },
  cardsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '2rem',
    marginBottom: '3rem',
  },
  card: {
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.medium,
    boxShadow: theme.shadows.medium,
    padding: '2rem',
    flex: '1 1 300px',
    maxWidth: '350px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: theme.shadows.large,
    },
  },
  cardIcon: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  cardTitle: {
    fontSize: '1.5rem',
    fontWeight: 600,
    color: theme.colors.text.primary,
    marginBottom: '1rem',
  },
  cardDescription: {
    color: theme.colors.text.secondary,
    marginBottom: '1.5rem',
    lineHeight: 1.6,
  },
  cardButton: {
    backgroundColor: theme.colors.primary,
    color: '#fff',
    border: 'none',
    borderRadius: theme.borderRadius.small,
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
    marginTop: 'auto',
    '&:hover': {
      backgroundColor: theme.colors.primaryDark,
    },
  },
  infoSection: {
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.medium,
    boxShadow: theme.shadows.small,
    padding: '2rem',
    textAlign: 'center',
  },
  infoTitle: {
    fontSize: '1.8rem',
    fontWeight: 600,
    color: theme.colors.text.primary,
    marginBottom: '1rem',
  },
  infoText: {
    color: theme.colors.text.secondary,
    lineHeight: 1.8,
    maxWidth: '800px',
    margin: '0 auto',
  },
});

export default HomePage;
