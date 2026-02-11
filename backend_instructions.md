
# Backend Implementation Guide (Mini Project Submission)

This file contains the complete instructions and code snippets for setting up the real Node.js/Express/MySQL backend.

## 1. MySQL Schema (`schema.sql`)
```sql
CREATE DATABASE smart_kb;
USE smart_kb;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    google_id VARCHAR(255),
    role ENUM('admin', 'user') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL
);

CREATE TABLE articles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    category_id INT,
    user_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

## 2. Environment Variables (`.env`)
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASS=yourpassword
DB_NAME=smart_kb
JWT_SECRET=supersecretkey123
GOOGLE_CLIENT_ID=your_id
GOOGLE_CLIENT_SECRET=your_secret
```

## 3. Server Structure (`server.js`)
```javascript
const express = require('express');
const mysql = require('mysql2');
const jwt = require('jsonwebtoken');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
require('dotenv').config();

const app = express();
app.use(express.json());

// Database Connection
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});

// Passport Google Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
  },
  async (accessToken, refreshToken, profile, done) => {
    // 1. Check if user exists in DB
    // 2. If not, create new user
    // 3. Generate JWT and return user data
  }
));

// Protected Routes Middleware
const authenticateJWT = (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).json({ message: 'Access Denied' });
    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).json({ message: 'Invalid Token' });
    }
};

// Role Check Middleware
const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    next();
};

// API Endpoints
app.get('/api/articles', authenticateJWT, (req, res) => { /* GET articles logic */ });
app.post('/api/articles', authenticateJWT, (req, res) => { /* POST article logic */ });
app.delete('/api/articles/:id', authenticateJWT, (req, res) => {
    // If admin delete any, if user only delete own
});

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));
```

## 4. Setup Steps
1. Install dependencies: `npm install express mysql2 jsonwebtoken passport passport-google-oauth20 dotenv cors`
2. Configure MySQL by running `schema.sql`.
3. Set up Google Cloud Console credentials for OAuth 2.0.
4. Update the frontend `services/api.js` to point to `localhost:5000`.
