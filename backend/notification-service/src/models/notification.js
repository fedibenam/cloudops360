const pool = require('../config/db');

const createNotification = async (userId, type, message) => {
  const result = await pool.query(
    'INSERT INTO notifications (user_id, type, message, status) VALUES ($1, $2, $3, $4) RETURNING *',
    [userId, type, message, 'UNREAD']
  );
  return result.rows[0];
};

const getAllNotificationsByUser = async (userId) => {
  const result = await pool.query(
    'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC',
    [userId]
  );
  return result.rows;
};

const getNotificationById = async (id, userId) => {
  const result = await pool.query(
    'SELECT * FROM notifications WHERE id = $1 AND user_id = $2',
    [id, userId]
  );
  return result.rows[0];
};

const markAsRead = async (id, userId) => {
  const result = await pool.query(
    'UPDATE notifications SET status = $1 WHERE id = $2 AND user_id = $3 RETURNING *',
    ['READ', id, userId]
  );
  return result.rows[0];
};

const deleteNotification = async (id, userId) => {
  const result = await pool.query(
    'DELETE FROM notifications WHERE id = $1 AND user_id = $2 RETURNING *',
    [id, userId]
  );
  return result.rows[0];
};

const getUnreadCount = async (userId) => {
  const result = await pool.query(
    'SELECT COUNT(*) FROM notifications WHERE user_id = $1 AND status = $2',
    [userId, 'UNREAD']
  );
  return parseInt(result.rows[0].count);
};

module.exports = {
  createNotification,
  getAllNotificationsByUser,
  getNotificationById,
  markAsRead,
  deleteNotification,
  getUnreadCount
};