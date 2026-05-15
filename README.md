# 🚦 CrashStats — Accident Tracking & Analysis System

> A full-stack web application for reporting, managing, and analyzing road accident data to improve public safety and support data-driven decision-making.

Built as a **3rd Semester Mini Project** for MCA at Yenepoya Institute of Arts, Science, Commerce and Management, Yenepoya (Deemed to be University).

---

## 📌 About the Project

CrashStats is a centralized platform that allows the public to report road accidents and enables administrators (traffic authorities, analysts) to study patterns, identify accident-prone zones, and make informed policy decisions — all through an interactive web dashboard.

The system follows a clean **3-tier architecture**: React.js frontend → Node.js/Express.js REST API → MySQL database.

---

## ✨ Features

### For Users (Public)
- Secure registration and login
- Submit accident reports with details: location, severity, cause, vehicle type, weather conditions, and GPS coordinates
- View submission status

### For Admins (Authorities / Analysts)
- Interactive dashboard with charts and statistics
- Filter accident records by severity, location, date, and more
- Identify accident hotspots using coordinate data
- Export reports
- Full CRUD control over accident records

### Security
- JWT (JSON Web Token) based authentication
- Role-based access control (User / Admin)
- Encrypted passwords
- Input sanitization (SQL injection & XSS prevention)

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, HTML5, CSS3, Bootstrap |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Auth | JSON Web Tokens (JWT) |
| Dev Tools | Visual Studio Code, Git |
| Libraries | dotenv, cors, bcrypt |

---

## 🗄️ Database Schema

```sql
CREATE DATABASE IF NOT EXISTS crashstats;
USE crashstats;

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE accidents (
    accident_id INT AUTO_INCREMENT PRIMARY KEY,
    date DATE NOT NULL,
    location VARCHAR(255) NOT NULL,
    cause VARCHAR(255),
    severity ENUM('Minor', 'Moderate', 'Severe') NOT NULL,
    lat DECIMAL(10, 8),
    lng DECIMAL(11, 8),
    vehicle VARCHAR(100),
    weather VARCHAR(100),
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(user_id)
);
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | Register a new user |
| POST | `/api/login` | Authenticate and receive JWT |
| GET | `/api/accidents` | Fetch all accident records |
| POST | `/api/accidents` | Submit a new accident report |
| PUT | `/api/accidents/:id` | Update an existing record (Admin) |
| DELETE | `/api/accidents/:id` | Delete a record (Admin) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or higher
- MySQL Server v8.0 or higher
- A modern web browser (Chrome, Firefox, Edge)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/crashstats.git
   cd crashstats
   ```

2. **Set up the database**
   ```bash
   mysql -u root -p < database/update_schema.sql
   ```

3. **Configure environment variables**

   Create a `.env` file inside the `backend/` folder:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=crashstats
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```

4. **Install and run the backend**
   ```bash
   cd backend
   npm install
   npm start
   ```

5. **Install and run the frontend**
   ```bash
   cd frontend
   npm install
   npm start
   ```

6. Open your browser and navigate to `http://localhost:3000`

---

## 📁 Project Structure

```
crashstats/
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── AccidentForm.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── AdminPanel.jsx
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── backend/
│   ├── app.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── accidents.js
│   └── package.json
└── database/
    └── update_schema.sql
```

---

## 🔐 Test Credentials (Development Only)

| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `admin123` |
| User | `testuser` | `user123` |

> ⚠️ Change these before deploying to production.

---

## 🗺️ Future Enhancements

- [ ] Google Maps API integration for real-time hotspot mapping
- [ ] Machine learning model for accident prediction
- [ ] PDF / Excel report export
- [ ] Push notifications for critical accident events
- [ ] Mobile application (React Native)
- [ ] Cloud deployment (AWS / Azure)

---

## 🧪 Testing

| Test Case | Description | Status |
|-----------|-------------|--------|
| TC_01 | Login with valid credentials | ✅ Pass |
| TC_02 | Submit valid accident report | ✅ Pass |
| TC_03 | Missing required field validation | ✅ Pass |
| TC_04 | Admin filter by severity | ✅ Pass |
| TC_05 | Invalid login credentials | ✅ Pass |
| TC_06 | Unauthorized access attempt | ✅ Pass |
| TC_07 | Dashboard chart rendering | ✅ Pass |

---

## 📚 References

- [Node.js Documentation](https://nodejs.org)
- [React Documentation](https://react.dev)
- [MySQL Reference Manual](https://dev.mysql.com/doc/)
- [Express.js Guide](https://expressjs.com)
- [JWT Introduction](https://jwt.io)
- [OWASP Security Guidelines](https://owasp.org)

---

## 👤 Author

**[Your Name]**
Registration No: 24MCA[123]
MCA 3rd Semester
Yenepoya Institute of Arts, Science, Commerce and Management
Yenepoya (Deemed to be University), Mangaluru

**Guide:** [Ms Manjula]

---

## 📄 License

This project was developed for academic purposes at Yenepoya Institute. All rights reserved.
