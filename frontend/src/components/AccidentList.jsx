import { useState, useEffect } from 'react';
import axios from 'axios';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../styles/theme';

function AccidentList() {
  const { isDarkMode } = useTheme();
  const currentTheme = getTheme(isDarkMode);

  // Get styles based on the current theme
  const styles = getStyles(currentTheme);

  const [accidents, setAccidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchAccidents();
  }, []);

  const fetchAccidents = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/accidents');
      setAccidents(response.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching accidents:', error);
      setError('Failed to load accident data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Minor':
        return '#4caf50'; // Green
      case 'Moderate':
        return '#ff9800'; // Orange
      case 'Severe':
        return '#f44336'; // Red
      default:
        return '#757575'; // Gray
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Filter accidents based on search term
  const filteredAccidents = accidents.filter(accident =>
    accident.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    accident.cause.toLowerCase().includes(searchTerm.toLowerCase()) ||
    accident.severity.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (accident.weather && accident.weather.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (accident.vehicleType && accident.vehicleType.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Sort accidents based on sort configuration
  const sortedAccidents = [...filteredAccidents].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'ascending' ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'ascending' ? 1 : -1;
    }
    return 0;
  });

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Accident Records</h2>
        <div style={styles.searchContainer}>
          <input
            type="text"
            placeholder="Search by location, cause, severity, weather, or vehicle type..."
            value={searchTerm}
            onChange={handleSearch}
            style={styles.searchInput}
          />
        </div>
      </div>

      {loading ? (
        <div style={styles.loadingContainer}>
          <p style={styles.loadingText}>Loading accident data...</p>
        </div>
      ) : error ? (
        <div style={styles.errorContainer}>
          <p style={styles.errorText}>{error}</p>
          <button onClick={fetchAccidents} style={styles.retryButton}>
            Retry
          </button>
        </div>
      ) : (
        <>
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead style={styles.tableHeader}>
                <tr>
                  <th style={styles.headerCell} onClick={() => requestSort('id')}>
                    ID {sortConfig.key === 'id' && (
                      <span>{sortConfig.direction === 'ascending' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th style={styles.headerCell} onClick={() => requestSort('date')}>
                    Date {sortConfig.key === 'date' && (
                      <span>{sortConfig.direction === 'ascending' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th style={styles.headerCell} onClick={() => requestSort('location')}>
                    Location {sortConfig.key === 'location' && (
                      <span>{sortConfig.direction === 'ascending' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th style={styles.headerCell} onClick={() => requestSort('severity')}>
                    Severity {sortConfig.key === 'severity' && (
                      <span>{sortConfig.direction === 'ascending' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th style={styles.headerCell} onClick={() => requestSort('cause')}>
                    Cause {sortConfig.key === 'cause' && (
                      <span>{sortConfig.direction === 'ascending' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th style={styles.headerCell} onClick={() => requestSort('weather')}>
                    Weather {sortConfig.key === 'weather' && (
                      <span>{sortConfig.direction === 'ascending' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th style={styles.headerCell} onClick={() => requestSort('vehicleType')}>
                    Vehicle Type {sortConfig.key === 'vehicleType' && (
                      <span>{sortConfig.direction === 'ascending' ? '↑' : '↓'}</span>
                    )}
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedAccidents.length > 0 ? (
                  sortedAccidents.map((accident) => (
                    <tr key={accident.id} style={styles.tableRow}>
                      <td style={styles.cell}>{accident.id}</td>
                      <td style={styles.cell}>{formatDate(accident.date)}</td>
                      <td style={styles.cell}>{accident.location}</td>
                      <td style={styles.cell}>
                        <span style={{
                          ...styles.severityBadge,
                          backgroundColor: getSeverityColor(accident.severity)
                        }}>
                          {accident.severity}
                        </span>
                      </td>
                      <td style={styles.cell}>{accident.cause}</td>
                      <td style={styles.cell}>{accident.weather || 'Unknown'}</td>
                      <td style={styles.cell}>{accident.vehicleType || 'Unknown'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" style={styles.noDataCell}>
                      No accidents found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div style={styles.footer}>
            <p style={styles.recordCount}>
              Showing {sortedAccidents.length} of {accidents.length} records
            </p>
          </div>
        </>
      )}
    </div>
  );
}

// Get styles based on current theme
const getStyles = (theme) => ({
  container: {
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.large,
    boxShadow: theme.shadows.medium,
    padding: '30px',
    width: '100%',
    color: theme.colors.text.primary,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  title: {
    fontSize: '24px',
    fontWeight: 600,
    color: theme.colors.primary,
    margin: 0,
  },
  searchContainer: {
    flex: '1',
    maxWidth: '400px',
    marginLeft: '20px',
  },
  searchInput: {
    width: '100%',
    padding: '10px 16px',
    borderRadius: theme.borderRadius.medium,
    border: `1px solid ${theme.colors.border}`,
    backgroundColor: theme.type === 'dark' ? theme.colors.background.dark : 'white',
    color: theme.colors.text.primary,
    fontSize: '14px',
    outline: 'none',
  },
  tableContainer: {
    overflowX: 'auto',
    borderRadius: theme.borderRadius.medium,
    border: `1px solid ${theme.colors.border}`,
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '14px',
  },
  tableHeader: {
    backgroundColor: theme.colors.background.accent,
  },
  headerCell: {
    padding: '12px 16px',
    textAlign: 'left',
    fontWeight: 600,
    borderBottom: `2px solid ${theme.colors.border}`,
    color: theme.colors.text.primary,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  tableRow: {
    borderBottom: `1px solid ${theme.colors.border}`,
    '&:nth-child(even)': {
      backgroundColor: theme.type === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)',
    },
    '&:hover': {
      backgroundColor: theme.type === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
    },
  },
  cell: {
    padding: '12px 16px',
    textAlign: 'left',
    color: theme.colors.text.primary,
  },
  severityBadge: {
    display: 'inline-block',
    padding: '4px 8px',
    borderRadius: '4px',
    color: 'white',
    fontWeight: 500,
    fontSize: '12px',
  },
  footer: {
    display: 'flex',
    justifyContent: 'flex-end',
    padding: '16px 0',
  },
  recordCount: {
    fontSize: '14px',
    color: theme.colors.text.secondary,
    margin: 0,
  },
  loadingContainer: {
    padding: '40px 0',
    textAlign: 'center',
  },
  loadingText: {
    color: theme.colors.text.secondary,
    fontSize: '16px',
  },
  errorContainer: {
    padding: '40px 0',
    textAlign: 'center',
  },
  errorText: {
    color: theme.colors.error,
    fontSize: '16px',
    marginBottom: '16px',
  },
  retryButton: {
    padding: '8px 16px',
    backgroundColor: theme.colors.primary,
    color: 'white',
    border: 'none',
    borderRadius: theme.borderRadius.medium,
    cursor: 'pointer',
  },
  noDataCell: {
    padding: '40px 0',
    textAlign: 'center',
    color: theme.colors.text.secondary,
  },
});

export default AccidentList;
