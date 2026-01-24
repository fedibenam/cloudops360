const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER || 'fedi',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'cloudopsdb',
  password: process.env.DB_PASSWORD || 'fedi',
  port: process.env.DB_PORT || 5432,
});

pool.on('connect', () => {
  console.log('PostgreSQL connected for Notification Service');
});

module.exports = pool;