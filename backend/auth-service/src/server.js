require('./tracing'); // MUST be first line

const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./config/db');
const client = require('prom-client');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Prometheus metrics
client.collectDefaultMetrics({ prefix: 'auth_service_' });

const httpRequestCounter = new client.Counter({
  name: 'auth_service_http_requests_total',
  help: 'Total HTTP requests',
  labelNames: ['method', 'route', 'status']
});

const httpRequestDuration = new client.Histogram({
  name: 'auth_service_http_request_duration_seconds',
  help: 'HTTP request duration in seconds',
  labelNames: ['method', 'route', 'status']
});

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost',
  'http://frontend',
  'http://cloudops.local'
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

// Request metrics middleware
app.use((req, res, next) => {
  const end = httpRequestDuration.startTimer();
  res.on('finish', () => {
    httpRequestCounter.inc({ method: req.method, route: req.path, status: String(res.statusCode) });
    end({ method: req.method, route: req.path, status: String(res.statusCode) });
  });
  next();
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    service: 'auth-service',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.json({ service: 'auth-service', status: 'UP' });
});

app.listen(PORT, () => {
  console.log(`Auth Service running on port ${PORT}`);
});