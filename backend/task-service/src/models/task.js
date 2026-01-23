const pool = require('../config/db');

const createTask = async (userId, title, description, status, priority) => {
  const result = await pool.query(
    'INSERT INTO tasks (user_id, title, description, status, priority) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [userId, title, description, status || 'pending', priority || 'medium']
  );
  return result.rows[0];
};

const getAllTasksByUser = async (userId) => {
  const result = await pool.query(
    'SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC',
    [userId]
  );
  return result.rows;
};

const getTaskById = async (id, userId) => {
  const result = await pool.query(
    'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
    [id, userId]
  );
  return result.rows[0];
};

const updateTask = async (id, userId, fields) => {
  const keys = Object.keys(fields);
  const values = Object.values(fields);
  const setQuery = keys.map((key, idx) => `${key}=$${idx + 1}`).join(', ');
  
  const result = await pool.query(
    `UPDATE tasks SET ${setQuery}, updated_at = CURRENT_TIMESTAMP WHERE id=$${keys.length + 1} AND user_id=$${keys.length + 2} RETURNING *`,
    [...values, id, userId]
  );
  return result.rows[0];
};

const deleteTask = async (id, userId) => {
  const result = await pool.query(
    'DELETE FROM tasks WHERE id=$1 AND user_id=$2 RETURNING *',
    [id, userId]
  );
  return result.rows[0];
};

module.exports = { 
  createTask, 
  getAllTasksByUser, 
  getTaskById,
  updateTask, 
  deleteTask 
};