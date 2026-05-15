import { useState } from 'react';
import AccidentForm from './components/AccidentForm';
import AccidentList from './components/AccidentList';
import Login from './components/Login';
import Register from './components/Register';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import DashboardPage from './components/DashboardPage';
import HomePage from './components/HomePage';
import NotificationCenter from './components/NotificationCenter';
import ThemeToggle from './components/ThemeToggle';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { getTheme } from './styles/theme';
import './styles/darkMode.css';

// App component that uses the theme context
function AppContent() {
  const { isDarkMode } = useTheme();
  const currentTheme = getTheme(isDarkMode);

  // Define styles with the current theme
  const styles = getStyles(currentTheme);

  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });
  const [showRegister, setShowRegister] = useState(false);
  const [activePage, setActivePage] = useState('home'); // 'home', 'form', 'dashboard', or 'list'
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const handleLogin = (user) => {
    setUser(user);
    setActivePage('home'); // Redirect to home page after login
  };

  const handleNavigate = (page) => {
    setActivePage(page);
  };

  return (
    <div className="App" style={{...styles.app, backgroundColor: currentTheme.colors.background.default}}>
      <Header
        user={user}
        onLogout={handleLogout}
        onLoginClick={() => setShowRegister(false)}
        onRegisterClick={() => setShowRegister(true)}
        onDashboardClick={() => setActivePage(activePage === 'dashboard' ? 'home' : 'dashboard')}
        onNotificationClick={() => setShowNotifications(true)}
        themeToggle={<ThemeToggle />}
        onNavigate={handleNavigate}
      />

      {/* Notification Center */}
      {user && (
        <NotificationCenter
          isOpen={showNotifications}
          onClose={() => setShowNotifications(false)}
        />
      )}

      <main style={{...styles.main, color: currentTheme.colors.text.primary}}>
        {user ? (
          <Dashboard>
            {activePage === 'home' ? (
              <HomePage onNavigate={handleNavigate} />
            ) : activePage === 'dashboard' ? (
              <DashboardPage />
            ) : activePage === 'list' ? (
              <div style={styles.dashboardContent}>
                <div style={styles.dataSection}>
                  <AccidentList />
                </div>
              </div>
            ) : (
              <div style={styles.dashboardContent}>
                <div style={styles.formSection}>
                  <AccidentForm />
                </div>
              </div>
            )}
          </Dashboard>
        ) : showRegister ? (
          <div style={styles.authContainer}>
            <Register onRegister={() => setShowRegister(false)} />
            <p style={styles.authToggle}>
              Already have an account?{' '}
              <button
                onClick={() => setShowRegister(false)}
                style={styles.authToggleButton}
              >
                Login
              </button>
            </p>
          </div>
        ) : (
          <div style={styles.authContainer}>
            <Login onLogin={handleLogin} />
            <p style={styles.authToggle}>
              Don't have an account?{' '}
              <button
                onClick={() => setShowRegister(true)}
                style={styles.authToggleButton}
              >
                Register
              </button>
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

// Define styles as a function that takes the current theme
const getStyles = (theme) => ({
  app: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: theme.colors.background.default,
  },
  main: {
    flex: 1,
    paddingBottom: '40px',
    paddingTop: '20px',
  },
  dashboardContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
    width: '100%',
    padding: '0 20px',
  },
  formSection: {
    marginBottom: '20px',
  },
  dataSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },
  authContainer: {
    minHeight: 'calc(100vh - 64px - 350px)', // Adjust based on header and footer height
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px 20px',
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.medium,
    boxShadow: theme.shadows.medium,
    margin: '0 auto',
    maxWidth: '500px',
  },
  authToggle: {
    marginTop: '20px',
    textAlign: 'center',
    color: theme.colors.text.secondary,
    fontSize: '14px',
  },
  authToggleButton: {
    background: 'none',
    border: 'none',
    color: theme.colors.primary,
    cursor: 'pointer',
    fontWeight: 500,
    fontSize: '14px',
    padding: '0',
    textDecoration: 'underline',
  },
});

// Wrapper component that provides the theme context
function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
