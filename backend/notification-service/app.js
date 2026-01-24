const express = require('express');
const cors = require('cors');
const notificationRoutes = require('./src/routes/notificationRoutes');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({ service: 'notification-service', status: 'UP' });
});

// Notification routes
app.use('/api/notifications', notificationRoutes);

module.exports = app;