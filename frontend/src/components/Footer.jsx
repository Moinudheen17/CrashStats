import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../styles/theme';

function Footer() {
  const { isDarkMode } = useTheme();
  const currentTheme = getTheme(isDarkMode);
  const currentYear = new Date().getFullYear();

  // Get styles with current theme
  const footerStyles = getStyles(currentTheme);

  return (
    <footer style={footerStyles.footer}>
      <div style={footerStyles.container}>
        <div style={footerStyles.content}>
          <div style={footerStyles.section}>
            <h3 style={footerStyles.title}>CrashStats</h3>
            <p style={footerStyles.description}>
              A comprehensive accident tracking and analysis system designed to help
              improve road safety through data-driven insights.
            </p>
          </div>

          <div style={footerStyles.section}>
            <h3 style={footerStyles.title}>Quick Links</h3>
            <ul style={footerStyles.linkList}>
              <li style={footerStyles.linkItem}>
                <a href="#" style={footerStyles.link}>Home</a>
              </li>
              <li style={footerStyles.linkItem}>
                <a href="#" style={footerStyles.link}>About</a>
              </li>
              <li style={footerStyles.linkItem}>
                <a href="#" style={footerStyles.link}>Contact</a>
              </li>
              <li style={footerStyles.linkItem}>
                <a href="#" style={footerStyles.link}>Privacy Policy</a>
              </li>
            </ul>
          </div>

          <div style={footerStyles.section}>
            <h3 style={footerStyles.title}>Contact</h3>
            <p style={footerStyles.contactItem}>Email: info@crashstats.com</p>
            <p style={footerStyles.contactItem}>Phone: (123) 456-7890</p>
            <p style={footerStyles.contactItem}>Address: 123 Safety Road, Traffic City</p>
          </div>
        </div>

        <div style={footerStyles.copyright}>
          <p>&copy; {currentYear} CrashStats. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// Define styles as a function that takes the current theme
const getStyles = (theme) => ({
  footer: {
    backgroundColor: theme.type === 'dark' ? theme.colors.background.dark : theme.colors.dark,
    color: 'white',
    padding: '3rem 0 1.5rem',
    marginTop: '3rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
  },
  content: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: '2rem',
  },
  section: {
    flex: '1 1 300px',
    margin: '0 1rem 2rem 0',
  },
  title: {
    fontSize: '1.2rem',
    fontWeight: 500,
    marginBottom: '1rem',
    position: 'relative',
    paddingBottom: '0.5rem',
    color: theme.type === 'dark' ? theme.colors.text.light : 'white',
  },
  description: {
    fontSize: '0.9rem',
    lineHeight: 1.6,
    color: theme.type === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.7)',
  },
  linkList: {
    listStyle: 'none',
    padding: 0,
  },
  linkItem: {
    marginBottom: '0.5rem',
  },
  link: {
    color: theme.type === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.7)',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'color 0.3s ease',
  },
  contactItem: {
    fontSize: '0.9rem',
    marginBottom: '0.5rem',
    color: theme.type === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.7)',
  },
  copyright: {
    borderTop: theme.type === 'dark' ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(255, 255, 255, 0.1)',
    paddingTop: '1.5rem',
    textAlign: 'center',
    fontSize: '0.9rem',
    color: theme.type === 'dark' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(255, 255, 255, 0.5)',
  },
});

export default Footer;
