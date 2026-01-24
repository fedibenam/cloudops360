const Notification = require('../models/notification');

const createNotification = async (req, res) => {
  const { type, message } = req.body;
  const userId = req.user.id;

  try {
    if (!type || !message) {
      return res.status(400).json({ error: 'Type and message are required' });
    }

    const notification = await Notification.createNotification(userId, type, message);
    res.status(201).json({ message: 'Notification created successfully', notification });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const getNotifications = async (req, res) => {
  const userId = req.user.id;

  try {
    const notifications = await Notification.getAllNotificationsByUser(userId);
    res.json({ notifications });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const getUnreadCount = async (req, res) => {
  const userId = req.user.id;

  try {
    const count = await Notification.getUnreadCount(userId);
    res.json({ unreadCount: count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const markNotificationAsRead = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const notification = await Notification.markAsRead(id, userId);
    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' });
    }
    res.json({ message: 'Notification marked as read', notification });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const deleteNotification = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const result = await Notification.deleteNotification(id, userId);
    if (!result) {
      return res.status(404).json({ error: 'Notification not found' });
    }
    res.json({ message: 'Notification deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createNotification,
  getNotifications,
  getUnreadCount,
  markNotificationAsRead,
  deleteNotification
};