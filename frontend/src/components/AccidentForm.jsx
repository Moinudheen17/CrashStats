import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../styles/theme';
import { createAccidentReportNotification, createSevereAccidentNotification } from '../utils/notificationUtils';

// Fix default marker icon issue in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function AccidentForm() {
  const { isDarkMode } = useTheme();
  const currentTheme = getTheme(isDarkMode);

  // Get styles based on the current theme
  const styles = getStyles(currentTheme);

  const [formData, setFormData] = useState({
    date: '',
    location: '',
    severity: 'Minor',
    description: '',
    cause: '',
    latitude: '',
    longitude: '',
    weather: 'Clear',
    vehicleType: 'Car',
    created_by: localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user')).id
      : ''
  });

  const [showMap, setShowMap] = useState(false);

  const handleChange = (e) => {
    const updated = { ...formData, [e.target.name]: e.target.value };
    setFormData(updated);
    if (updated.latitude && updated.longitude) {
      setShowMap(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('Submitting form data:', formData);
      const response = await axios.post('http://localhost:5000/api/accidents', formData);
      console.log('Response:', response.data);
      const newAccident = response.data;

      // Create notification for the new accident report
      createAccidentReportNotification(newAccident);

      // If it's a severe accident, create an additional notification
      if (formData.severity === 'Severe') {
        createSevereAccidentNotification(newAccident);
      }

      toast.success('✅ Accident reported successfully!');
      setFormData({
        ...formData,
        description: '',
        cause: ''
      });
    } catch (err) {
      console.error('Error submitting accident:', err);
      if (err.response) {
        console.error('Response error data:', err.response.data);
        toast.error(`❌ Failed to submit accident: ${err.response.data.error || err.message}`);
      } else if (err.request) {
        console.error('Request error:', err.request);
        toast.error('❌ Network error - server not responding');
      } else {
        console.error('Error message:', err.message);
        toast.error(`❌ Error: ${err.message}`);
      }
    }
  };

  const mapPosition = [
    parseFloat(formData.latitude) || 0,
    parseFloat(formData.longitude) || 0,
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Report an Accident</h2>
        <p style={styles.subtitle}>Please fill in the details of the accident</p>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formRow}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Location</label>
            <input
              type="text"
              name="location"
              placeholder="e.g. Main St & 5th Ave"
              value={formData.location}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.formRow}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Severity</label>
            <select
              name="severity"
              value={formData.severity}
              onChange={handleChange}
              required
              style={styles.select}
            >
              <option value="Minor">Minor</option>
              <option value="Moderate">Moderate</option>
              <option value="Severe">Severe</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Cause</label>
            <input
              type="text"
              name="cause"
              placeholder="e.g. Distracted driving"
              value={formData.cause}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.formRow}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Weather Condition</label>
            <select
              name="weather"
              value={formData.weather}
              onChange={handleChange}
              required
              style={styles.select}
            >
              <option value="Clear">Clear</option>
              <option value="Rain">Rain</option>
              <option value="Snow">Snow</option>
              <option value="Fog">Fog</option>
              <option value="Wind">Wind</option>
              <option value="Unknown">Unknown</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Vehicle Type</label>
            <select
              name="vehicleType"
              value={formData.vehicleType}
              onChange={handleChange}
              required
              style={styles.select}
            >
              <option value="Car">Car</option>
              <option value="Truck">Truck</option>
              <option value="Motorcycle">Motorcycle</option>
              <option value="Bicycle">Bicycle</option>
              <option value="Bus">Bus</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Description</label>
          <textarea
            name="description"
            placeholder="Provide details about the accident..."
            value={formData.description}
            onChange={handleChange}
            required
            style={styles.textarea}
          />
        </div>

        <div style={styles.formRow}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Latitude</label>
            <input
              type="text"
              name="latitude"
              placeholder="e.g. 40.7128"
              value={formData.latitude}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Longitude</label>
            <input
              type="text"
              name="longitude"
              placeholder="e.g. -74.0060"
              value={formData.longitude}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>
        </div>

        <button type="submit" style={styles.button}>
          Submit Report
        </button>
      </form>

      {showMap && (
        <div style={styles.mapContainer}>
          <h3 style={styles.mapTitle}>Location Preview</h3>
          <div style={styles.map}>
            <MapContainer center={mapPosition} zoom={13} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={mapPosition}>
                <Popup>{formData.location || 'Accident Location'}</Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      )}

      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  );
}

// Get styles based on current theme
const getStyles = (theme) => ({
  container: {
    width: '100%',
    backgroundColor: theme.colors.background.paper,
    padding: '30px',
    borderRadius: theme.borderRadius.large,
    boxShadow: theme.shadows.medium,
    color: theme.colors.text.primary,
  },
  header: {
    marginBottom: '30px',
    textAlign: 'center',
  },
  title: {
    fontSize: '28px',
    fontWeight: 600,
    color: theme.colors.primary,
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '16px',
    color: theme.colors.text.secondary,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  formRow: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
  },
  formGroup: {
    flex: 1,
    minWidth: '250px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    fontWeight: 500,
    color: theme.colors.text.primary,
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: theme.borderRadius.medium,
    border: `1px solid ${theme.colors.border}`,
    backgroundColor: theme.type === 'dark' ? theme.colors.background.dark : 'white',
    color: theme.colors.text.primary,
    fontSize: '16px',
    transition: 'border-color 0.3s, box-shadow 0.3s',
    outline: 'none',
  },
  select: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: theme.borderRadius.medium,
    border: `1px solid ${theme.colors.border}`,
    backgroundColor: theme.type === 'dark' ? theme.colors.background.dark : 'white',
    color: theme.colors.text.primary,
    fontSize: '16px',
    cursor: 'pointer',
    outline: 'none',
  },
  textarea: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: theme.borderRadius.medium,
    border: `1px solid ${theme.colors.border}`,
    backgroundColor: theme.type === 'dark' ? theme.colors.background.dark : 'white',
    color: theme.colors.text.primary,
    fontSize: '16px',
    minHeight: '120px',
    resize: 'vertical',
    outline: 'none',
  },
  button: {
    padding: '14px 24px',
    backgroundColor: theme.colors.primary,
    color: 'white',
    border: 'none',
    borderRadius: theme.borderRadius.medium,
    fontSize: '16px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background-color 0.3s, transform 0.2s',
    marginTop: '10px',
  },
  mapContainer: {
    marginTop: '40px',
  },
  mapTitle: {
    fontSize: '18px',
    fontWeight: 500,
    marginBottom: '15px',
    color: theme.colors.text.primary,
  },
  map: {
    height: '300px',
    borderRadius: theme.borderRadius.medium,
    overflow: 'hidden',
    border: `1px solid ${theme.colors.border}`,
    boxShadow: theme.shadows.small,
  },
});

// End of component

export default AccidentForm;
