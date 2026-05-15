// Export utilities for generating CSV and PDF files

/**
 * Convert accident data to CSV format and trigger download
 * @param {Array} accidents - Array of accident objects
 * @param {String} filename - Name of the file to download
 */
export const exportToCSV = (accidents, filename = 'accident-data') => {
  if (!accidents || !accidents.length) {
    console.error('No data to export');
    return;
  }

  // Define the headers based on the accident object properties
  const headers = [
    'ID',
    'Date',
    'Location',
    'Severity',
    'Description',
    'Cause',
    'Weather',
    'Vehicle Type',
    'Latitude',
    'Longitude'
  ];

  // Create CSV header row
  let csvContent = headers.join(',') + '\\n';

  // Add data rows
  accidents.forEach(accident => {
    const row = [
      accident.id,
      formatDateForCSV(accident.date),
      escapeCsvValue(accident.location),
      accident.severity,
      escapeCsvValue(accident.description),
      escapeCsvValue(accident.cause),
      accident.weather || 'Unknown',
      accident.vehicleType || 'Unknown',
      accident.latitude,
      accident.longitude
    ];
    csvContent += row.join(',') + '\\n';
  });

  // Create a Blob with the CSV content
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  // Create a link element and trigger download
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}-${formatDateForFilename(new Date())}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Generate a PDF report of accident data and trigger download
 * @param {Array} accidents - Array of accident objects
 * @param {Object} stats - Statistics about the accidents
 * @param {String} filename - Name of the file to download
 */
export const exportToPDF = async (accidents, stats, filename = 'accident-report') => {
  try {
    // Dynamically import jspdf and jspdf-autotable to reduce initial bundle size
    const { jsPDF } = await import('jspdf');
    const { default: autoTable } = await import('jspdf-autotable');

    if (!accidents || !accidents.length) {
      console.error('No data to export');
      return;
    }

  // Create a new PDF document
  const doc = new jsPDF();

  // Add title
  doc.setFontSize(18);
  doc.text('Accident Report', 14, 22);

  // Add date
  doc.setFontSize(11);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

  // Initialize position variable
  let yPos = 40;

  // Add statistics if available
  if (stats) {
    doc.setFontSize(14);
    doc.text('Summary Statistics', 14, 40);

    doc.setFontSize(10);
    yPos = 50; // Reset position for stats
    if (stats.totalAccidents !== undefined) {
      doc.text(`Total Accidents: ${stats.totalAccidents}`, 14, yPos);
      yPos += 7;
    }
    if (stats.severeAccidents !== undefined) {
      doc.text(`Severe Accidents: ${stats.severeAccidents}`, 14, yPos);
      yPos += 7;
    }
    if (stats.recentAccidents !== undefined) {
      doc.text(`Accidents in Last 30 Days: ${stats.recentAccidents}`, 14, yPos);
      yPos += 15;
    }
  }

  // Prepare data for the table
  const tableData = accidents.map(accident => [
    accident.id,
    formatDate(accident.date),
    accident.location,
    accident.severity,
    accident.cause,
    accident.weather || 'Unknown',
    accident.vehicleType || 'Unknown'
  ]);

  // Add the table
  autoTable(doc, {
    head: [['ID', 'Date', 'Location', 'Severity', 'Cause', 'Weather', 'Vehicle Type']],
    body: tableData,
    startY: stats ? 65 : 40,
    theme: 'grid',
    styles: {
      fontSize: 9,
      cellPadding: 3
    },
    headStyles: {
      fillColor: [63, 81, 181],
      textColor: 255
    },
    columnStyles: {
      0: { cellWidth: 15 }, // ID
      1: { cellWidth: 25 }, // Date
      2: { cellWidth: 50 }, // Location
      3: { cellWidth: 25 }, // Severity
      4: { cellWidth: 50 }  // Cause
    }
  });

  // Add footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.text(
      'CrashStats - Accident Tracking System',
      doc.internal.pageSize.width / 2,
      doc.internal.pageSize.height - 10,
      { align: 'center' }
    );
    doc.text(
      `Page ${i} of ${pageCount}`,
      doc.internal.pageSize.width - 20,
      doc.internal.pageSize.height - 10
    );
  }

  // Save the PDF
  doc.save(`${filename}-${formatDateForFilename(new Date())}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Could not generate PDF. Please make sure jspdf and jspdf-autotable are installed.');
  }
};

// Helper functions
const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const formatDateForCSV = (dateString) => {
  return new Date(dateString).toISOString().split('T')[0];
};

const formatDateForFilename = (date) => {
  return date.toISOString().split('T')[0];
};

const escapeCsvValue = (value) => {
  if (!value) return '';
  // If the value contains commas, quotes, or newlines, wrap it in quotes
  const needsQuotes = /[",\n\r]/.test(value);
  // Replace any quotes in the value with double quotes
  const escaped = String(value).replace(/"/g, '""');
  return needsQuotes ? `"${escaped}"` : escaped;
};
