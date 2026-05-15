import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './ThemeToggle.css';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  // Add a click handler with console log for debugging
  const handleToggle = () => {
    console.log('Toggle clicked. Current isDarkMode:', isDarkMode);
    toggleTheme();
    console.log('After toggle. New isDarkMode should be:', !isDarkMode);
  };

  return (
    <div className="theme-toggle-container">
      {/* Fancy toggle switch */}
      <span className="theme-toggle-icon">☀️</span>
      <label className="theme-toggle-switch">
        <input
          type="checkbox"
          checked={isDarkMode}
          onChange={handleToggle}
          className="theme-toggle-input"
        />
        <span
          className={`theme-toggle-slider ${isDarkMode ? 'dark' : ''}`}
          onClick={handleToggle}
        />
      </label>
      <span className="theme-toggle-icon">🌙</span>

      {/* Simple fallback button */}
      <button
        className="theme-toggle-button"
        onClick={handleToggle}
      >
        {isDarkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </div>
  );
};

export default ThemeToggle;
