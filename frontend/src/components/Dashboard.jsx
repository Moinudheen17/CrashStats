import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../styles/theme';

function Dashboard({ children }) {
  const { isDarkMode } = useTheme();
  const currentTheme = getTheme(isDarkMode);

  // Get styles with current theme
  const dashboardStyles = getStyles(currentTheme);

  return (
    <div style={dashboardStyles.dashboard}>
      <div style={dashboardStyles.container}>
        <div style={dashboardStyles.content}>
          {children}
        </div>
      </div>
    </div>
  );
}

// Define styles as a function that takes the current theme
const getStyles = (theme) => ({
  dashboard: {
    backgroundColor: theme.colors.background.default,
    color: theme.colors.text.primary,
    minHeight: 'calc(100vh - 64px - 350px)', // Adjust based on header and footer height
    padding: '2rem 0',
    position: 'relative',
    borderTop: `4px solid ${theme.colors.primary}`,
  },
  container: {
    width: '100%',
    padding: '0 1rem',
  },
  content: {
    width: '100%',
  },
});

export default Dashboard;
