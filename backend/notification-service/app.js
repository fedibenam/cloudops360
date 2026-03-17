const express = require('express');
const cors = require('cors');
const notificationRoutes = require('./src/routes/notificationRoutes');

const app = express();

// ✅ Fixed CORS
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost',
  'http://frontend'
];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      callback(null, origin);
    } else {
      callback(null, true);
    }
  },
  credentials: true
}));

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ service: 'notification-service', status: 'UP' });
});

app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'UP',
        service: 'notification-service',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

app.use('/api/notifications', notificationRoutes);

module.exports = app;