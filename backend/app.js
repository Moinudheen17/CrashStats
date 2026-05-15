const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'crashstats-secret';

// MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'crashstats'
});

db.connect((err) => {
  if (err) throw err;
  console.log('MySQL connected!');
});

// Test route
app.get('/', (req, res) => {
  res.send('crashstats API Running 🚀');
});

// Create accident
app.post('/api/accidents', (req, res) => {
  console.log('Received accident data:', req.body);
  const { date, location, severity, description, cause, latitude, longitude, weather, vehicleType, created_by } = req.body;

  // Validate required fields
  if (!date || !location || !severity || !description || !cause || !latitude || !longitude) {
    console.error('Missing required fields');
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Use default values for new fields if not provided
  const weatherValue = weather || 'Unknown';
  const vehicleTypeValue = vehicleType || 'Unknown';

  const sql = `INSERT INTO accidents (date, location, severity, description, cause, latitude, longitude, weather, vehicleType, created_by)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  console.log('SQL Query:', sql);
  console.log('SQL Parameters:', [date, location, severity, description, cause, latitude, longitude, weatherValue, vehicleTypeValue, created_by]);

  db.query(sql, [date, location, severity, description, cause, latitude, longitude, weatherValue, vehicleTypeValue, created_by], (err, result) => {
    if (err) {
      console.error('MySQL Error:', err);
      return res.status(500).json({ error: err.message });
    }
    console.log('Accident recorded successfully:', result);
    res.status(201).json({
      message: 'Accident recorded successfully!',
      id: result.insertId,
      date,
      location,
      severity,
      cause,
      weather: weatherValue,
      vehicleType: vehicleTypeValue
    });
  });
});

// Get all accidents
app.get('/api/accidents', (req, res) => {
  const sql = 'SELECT * FROM accidents';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('MySQL Error:', err);
      return res.status(500).json({ error: err.message });
    }
    res.status(200).json(results);
  });
});

// Register (no password hashing)
app.post('/api/register', (req, res) => {
  const { username, email, password } = req.body;
  const sql = 'INSERT INTO users (username, email, password) VALUES (?, ?, ?)';
  db.query(sql, [username, email, password], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'User registered successfully' });
  });
});

// Login (plain password comparison)
app.post('/api/login', (req, res) => {
  const email = req.body.email?.trim();
  const password = req.body.password?.trim();

  console.log('Login attempt for:', email);

  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], (err, results) => {
    if (err) {
      console.error('MySQL Error:', err);
      return res.status(500).json({ error: err.message });
    }

    if (results.length === 0) {
      console.log('❌ User not found in DB');
      return res.status(401).json({ error: 'User not found' });
    }

    const user = results[0];
    console.log('✅ User found, checking password...');

    if (password !== user.password) {
      console.log('❌ Incorrect password');
      console.log('Password entered:', password);
      console.log('Stored in DB:', user.password);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    console.log('✅ Login successful for:', user.username);
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '2h' });
    res.status(200).json({ token, user: { id: user.id, username: user.username } });
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

