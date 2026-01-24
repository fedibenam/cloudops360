import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios, { AxiosError } from 'axios';
import './Notifications.css';

interface Notification {
  id: number;
  user_id: number;
  type: string;
  message: string;
  status: 'UNREAD' | 'READ';
  created_at: string;
}

const Notifications: React.FC = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [formData, setFormData] = useState({
    type: 'info',
    message: ''
  });
  const [error, setError] = useState('');

  const getAuthHeader = useCallback(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return null;
    }
    return { Authorization: `Bearer ${token}` };
  }, [navigate]);

  const fetchNotifications = useCallback(async () => {
    try {
      const headers = getAuthHeader();
      if (!headers) return;

      const response = await axios.get('http://localhost:3003/api/notifications', { headers });
      setNotifications(response.data.notifications);
    } catch (err) {
      if (err instanceof AxiosError && err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
      console.error('Failed to fetch notifications:', err);
    } finally {
      setLoading(false);
    }
  }, [getAuthHeader, navigate]);

  const fetchUnreadCount = useCallback(async () => {
    try {
      const headers = getAuthHeader();
      if (!headers) return;

      const response = await axios.get('http://localhost:3003/api/notifications/unread-count', { headers });
      setUnreadCount(response.data.unreadCount);
    } catch (err) {
      console.error('Failed to fetch unread count:', err);
    }
  }, [getAuthHeader]);

  useEffect(() => {
    fetchNotifications();
    fetchUnreadCount();
  }, [fetchNotifications, fetchUnreadCount]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const headers = getAuthHeader();
      if (!headers) return;

      await axios.post('http://localhost:3003/api/notifications', formData, { headers });

      setShowModal(false);
      setFormData({ type: 'info', message: '' });
      fetchNotifications();
      fetchUnreadCount();
    } catch (err) {
      if (err instanceof AxiosError) {
        setError(err.response?.data?.error || 'Failed to create notification');
      }
    }
  };

  const handleMarkAsRead = async (id: number) => {
    try {
      const headers = getAuthHeader();
      if (!headers) return;

      await axios.put(`http://localhost:3003/api/notifications/${id}/read`, {}, { headers });
      fetchNotifications();
      fetchUnreadCount();
    } catch (err) {
      console.error('Failed to mark notification as read:', err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this notification?')) return;

    try {
      const headers = getAuthHeader();
      if (!headers) return;

      await axios.delete(`http://localhost:3003/api/notifications/${id}`, { headers });
      fetchNotifications();
      fetchUnreadCount();
    } catch (err) {
      console.error('Failed to delete notification:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return <div className="loading">Loading notifications...</div>;
  }

  return (
    <div className="notifications-container">
      <header className="notifications-header">
        <div>
          <h1>Notifications</h1>
          <p>Stay updated with your CloudOps360 activities</p>
        </div>
        <div className="header-actions">
          {unreadCount > 0 && (
            <span className="unread-badge">{unreadCount} unread</span>
          )}
          <button onClick={() => navigate('/dashboard')} className="btn-secondary">
            Dashboard
          </button>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </header>

      <div className="notifications-content">
        <div className="notifications-toolbar">
          <button
            onClick={() => setShowModal(true)}
            className="btn-create"
          >
            ➕ Create Notification
          </button>
        </div>

        {notifications.length === 0 ? (
          <div className="empty-state">
            <p>No notifications yet. You're all caught up!</p>
          </div>
        ) : (
          <div className="notification-list">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`notification-item ${notification.status === 'UNREAD' ? 'unread' : ''}`}
              >
                <div className="notification-content">
                  <div className="notification-header">
                    <span className={`notification-type ${notification.type}`}>
                      {notification.type}
                    </span>
                    {notification.status === 'UNREAD' && (
                      <span className="notification-status">NEW</span>
                    )}
                  </div>
                  <p className="notification-message">{notification.message}</p>
                  <small className="notification-time">
                    {formatDate(notification.created_at)}
                  </small>
                </div>
                <div className="notification-actions">
                  {notification.status === 'UNREAD' && (
                    <button
                      onClick={() => handleMarkAsRead(notification.id)}
                      className="btn-icon"
                      title="Mark as read"
                    >
                      ✓
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(notification.id)}
                    className="btn-icon"
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Create Notification</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="type">Type *</label>
                <select
                  id="type"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  required
                >
                  <option value="info">Info</option>
                  <option value="task">Task</option>
                  <option value="system">System</option>
                  <option value="alert">Alert</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Enter notification message..."
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowModal(false)} className="btn-cancel">
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;