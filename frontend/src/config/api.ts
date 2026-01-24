// Determine if we're in development mode
const isDevelopment = import.meta.env.DEV;

// API base URL - in both dev and Docker, services are accessed via localhost from browser
export const API_BASE_URL = isDevelopment 
  ? 'http://localhost' 
  : 'http://localhost';

// API endpoints configuration
export const API_ENDPOINTS = {
  AUTH: `${API_BASE_URL}:3001/api/auth`,
  TASKS: `${API_BASE_URL}:3002/api/tasks`,
  NOTIFICATIONS: `${API_BASE_URL}:3003/api/notifications`,
};

// Export individual service URLs for convenience
export const AUTH_API = API_ENDPOINTS.AUTH;
export const TASKS_API = API_ENDPOINTS.TASKS;
export const NOTIFICATIONS_API = API_ENDPOINTS.NOTIFICATIONS;

export default API_ENDPOINTS;