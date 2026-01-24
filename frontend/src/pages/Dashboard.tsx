import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

interface UserData {
  username?: string;
  email?: string;
}

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      setUserData({ username: payload.username, email: payload.email });
    } catch {
      console.error('Invalid token');
      localStorage.removeItem('token');
      navigate('/login');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>CloudOps360 Dashboard</h1>
        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      </header>

      <div className="dashboard-content">
        <h2>Welcome{userData?.username ? `, ${userData.username}` : ''}!</h2>
        <p>You have successfully logged in as {userData?.email ?? 'your account'}.</p>

        <div className="dashboard-cards">
          <div className="card">
            <h3>🚀 Services</h3>
            <p>Manage your cloud services</p>
            <button className="card-btn">View Services</button>
          </div>
          <div className="card">
            <h3>📊 Monitoring</h3>
            <p>View system metrics</p>
            <button className="card-btn">View Metrics</button>
          </div>
          <div className="card">
            <h3>🔧 Tasks</h3>
            <p>Manage your tasks and workflows</p>
            <button className="card-btn" onClick={() => navigate('/tasks')}>
              View Tasks
            </button>
          </div>
          <div className="card">
            <h3>🔔 Notifications</h3>
            <p>View and manage your notifications</p>
            <button className="card-btn" onClick={() => navigate('/notifications')}>
              View Notifications
            </button>
          </div>
          <div className="card">
            <h3>⚙️ Settings</h3>
            <p>Configure your account</p>
            <button className="card-btn">Manage Settings</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;