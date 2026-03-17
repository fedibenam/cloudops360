const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./config/db');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// ✅ Fixed CORS - properly handle multiple origins
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost',
  'http://frontend'
];

app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (like Postman, mobile apps)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      callback(null, origin); // Return the specific origin
    } else {
      callback(null, true); // Allow all in development
    }
  },
  credentials: true
}));

app.use(express.json());

// ✅✅✅ ADD HEALTH CHECK ENDPOINT HERE - BEFORE ROUTES ✅✅✅
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'UP',
        service: 'auth-service',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.json({ service: 'auth-service', status: 'UP' });
});

app.listen(PORT, () => {
  console.log(`Auth Service running on port ${PORT}`);
});