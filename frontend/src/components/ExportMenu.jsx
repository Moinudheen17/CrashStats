import React, { useState } from 'react';
import { exportToCSV, exportToPDF } from '../utils/exportUtils';
import { createExportNotification } from '../utils/notificationUtils';
import theme from '../styles/theme';

// Fallback export function that doesn't require PDF libraries
const exportToJSON = (accidents, filename = 'accident-data') => {
  if (!accidents || !accidents.length) {
    console.error('No data to export');
    return;
  }

  const dataStr = JSON.stringify(accidents, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}-${new Date().toISOString().split('T')[0]}.json`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

function ExportMenu({ accidents, stats, onExportComplete }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleExportCSV = () => {
    exportToCSV(accidents);
    createExportNotification('CSV');
    setIsOpen(false);
    if (onExportComplete) onExportComplete('CSV');
  };

  const handleExportPDF = async () => {
    try {
      await exportToPDF(accidents, stats);
      createExportNotification('PDF');
      setIsOpen(false);
      if (onExportComplete) onExportComplete('PDF');
    } catch (error) {
      console.error('PDF export failed:', error);
      // The error alert is already handled in exportUtils.js
    }
  };

  return (
    <div style={styles.container}>
      <button
        style={styles.exportButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        Export Data
      </button>

      {isOpen && (
        <div style={styles.menu}>
          <button
            style={styles.menuItem}
            onClick={handleExportCSV}
          >
            Export as CSV
          </button>
          <button
            style={styles.menuItem}
            onClick={handleExportPDF}
          >
            Export as PDF
          </button>
          <button
            style={styles.menuItem}
            onClick={() => {
              exportToJSON(accidents);
              createExportNotification('JSON');
              setIsOpen(false);
              if (onExportComplete) onExportComplete('JSON');
            }}
          >
            Export as JSON
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    position: 'relative',
    display: 'inline-block',
  },
  exportButton: {
    backgroundColor: theme.colors.primary,
    color: 'white',
    border: 'none',
    borderRadius: theme.borderRadius.medium,
    padding: '10px 16px',
    fontSize: '14px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    '&:hover': {
      backgroundColor: '#303f9f',
    },
  },
  menu: {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: '8px',
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.medium,
    boxShadow: theme.shadows.medium,
    zIndex: 10,
    minWidth: '180px',
    overflow: 'hidden',
  },
  menuItem: {
    display: 'block',
    width: '100%',
    padding: '12px 16px',
    textAlign: 'left',
    border: 'none',
    backgroundColor: 'transparent',
    fontSize: '14px',
    color: theme.colors.text.primary,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    '&:hover': {
      backgroundColor: 'rgba(0, 0, 0, 0.05)',
    },
    '&:not(:last-child)': {
      borderBottom: `1px solid ${theme.colors.border}`,
    },
  },
};

export default ExportMenu;
