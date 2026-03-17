const express = require('express');
const cors = require('cors');
const taskRoutes = require('./src/routes/taskRoutes');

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
  res.json({ service: 'task-service', status: 'UP' });
});

app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'UP',
        service: 'task-service',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

app.use('/api/tasks', taskRoutes);

module.exports = app;