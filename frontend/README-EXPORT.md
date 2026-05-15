# Export Functionality Setup

This application includes functionality to export data in various formats including CSV, PDF, and JSON.

## Installation Requirements

For the PDF export functionality to work properly, you need to install the following packages:

```bash
npm install jspdf jspdf-autotable
```

or if you're using yarn:

```bash
yarn add jspdf jspdf-autotable
```

## Available Export Formats

1. **CSV Export**: 
   - Exports accident data in comma-separated values format
   - Compatible with Excel, Google Sheets, and other spreadsheet applications
   - No additional libraries required

2. **PDF Export**:
   - Creates a formatted PDF report with accident data and statistics
   - Requires the jspdf and jspdf-autotable libraries
   - If these libraries are not installed, the application will show an error message

3. **JSON Export**:
   - Exports accident data in JSON format
   - Useful for data interchange or backup purposes
   - No additional libraries required
   - Serves as a fallback when PDF export is not available

## Troubleshooting

If you encounter errors with PDF export:

1. Make sure you've installed the required packages
2. Check the browser console for specific error messages
3. Try using the CSV or JSON export options as alternatives

## Usage

1. Navigate to the Dashboard page
2. Click the "Export Data" button
3. Select your preferred export format
4. The file will be automatically downloaded to your device
