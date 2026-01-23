const express = require('express');
const cors = require('cors');
const taskRoutes = require('./src/routes/taskRoutes'); // ✅ Fixed: Added 'src/' prefix

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({ service: 'task-service', status: 'UP' });
});

// Task routes
app.use('/api/tasks', taskRoutes);

module.exports = app;