// Global theme configuration
const lightTheme = {
  colors: {
    // Main colors - mix of red and blue
    primary: '#1a237e',     // Deep blue
    secondary: '#d32f2f',   // Vibrant red
    accent: '#7986cb',      // Light blue

    // Status colors
    success: '#4caf50',
    warning: '#ff9800',
    error: '#b71c1c',       // Darker red
    info: '#0d47a1',        // Darker blue

    // Neutral colors
    light: '#f5f5f5',
    dark: '#212121',

    // Text colors
    text: {
      primary: '#212121',   // Near black
      secondary: '#546e7a', // Blue-gray
      disabled: '#9e9e9e',
      light: '#ffffff',     // White text for dark backgrounds
    },

    // Background colors
    background: {
      default: '#f5f5f5',   // Light gray
      paper: '#ffffff',     // White
      accent: '#e3f2fd',    // Very light blue
      dark: '#263238',      // Dark blue-gray
    },

    // Additional colors
    border: '#e0e0e0',
    highlight: '#ff5252',   // Bright red for highlights
    crash: {
      red: '#d32f2f',
      blue: '#1976d2',
      dark: '#212121',
      light: '#ffffff',
    },
  },
};

const darkTheme = {
  colors: {
    // Main colors - darker versions for dark mode
    primary: '#303f9f',     // Slightly lighter blue for dark mode
    secondary: '#f44336',   // Brighter red for dark mode
    accent: '#5c6bc0',      // Adjusted light blue

    // Status colors - slightly brighter for dark mode
    success: '#66bb6a',
    warning: '#ffa726',
    error: '#e53935',
    info: '#42a5f5',

    // Neutral colors
    light: '#424242',
    dark: '#121212',

    // Text colors
    text: {
      primary: '#ffffff',   // White text on dark background
      secondary: '#b0bec5', // Light blue-gray
      disabled: '#78909c',
      light: '#e0e0e0',     // Slightly dimmed white
    },

    // Background colors
    background: {
      default: '#121212',   // Very dark gray (almost black)
      paper: '#1e1e1e',     // Dark gray
      accent: '#1a2327',    // Very dark blue
      dark: '#0a0a0a',      // Almost black
    },

    // Additional colors
    border: '#333333',
    highlight: '#ff5252',   // Same highlight color
    crash: {
      red: '#f44336',
      blue: '#42a5f5',
      dark: '#121212',
      light: '#e0e0e0',
    },
  },
};

// Shared theme properties
const sharedTheme = {
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontSize: 14,
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,
  },
  spacing: (multiplier = 1) => `${8 * multiplier}px`,
  borderRadius: {
    small: '4px',
    medium: '8px',
    large: '12px',
  },
  transitions: {
    default: 'all 0.3s ease',
  },
};

// Complete themes with shared properties
const light = {
  ...lightTheme,
  ...sharedTheme,
  shadows: {
    small: '0 2px 8px rgba(0, 0, 0, 0.1)',
    medium: '0 4px 12px rgba(0, 0, 0, 0.1)',
    large: '0 8px 24px rgba(0, 0, 0, 0.12)',
    red: '0 4px 12px rgba(211, 47, 47, 0.2)',
    blue: '0 4px 12px rgba(26, 35, 126, 0.2)',
    highlight: '0 0 15px rgba(255, 82, 82, 0.4)',
  },
  type: 'light'
};

const dark = {
  ...darkTheme,
  ...sharedTheme,
  shadows: {
    small: '0 2px 8px rgba(0, 0, 0, 0.3)',
    medium: '0 4px 12px rgba(0, 0, 0, 0.4)',
    large: '0 8px 24px rgba(0, 0, 0, 0.5)',
    red: '0 4px 12px rgba(244, 67, 54, 0.3)',
    blue: '0 4px 12px rgba(66, 165, 245, 0.3)',
    highlight: '0 0 15px rgba(255, 82, 82, 0.5)',
  },
  type: 'dark'
};

// Function to get theme based on mode
export const getTheme = (isDarkMode) => isDarkMode ? dark : light;

// Default theme (light)
const theme = light;

export { light, dark };
export default theme;
