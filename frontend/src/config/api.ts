// Determine if we're in development mode
const isDevelopment = import.meta.env.DEV;

// API base URL - in K8s, everything goes through ingress on cloudops.local
export const API_BASE_URL = isDevelopment 
  ? 'http://localhost'     // local dev with docker-compose
  : 'http://cloudops.local'; // K8s via ingress

// API endpoints configuration
export const API_ENDPOINTS = {
  AUTH: isDevelopment 
    ? `${API_BASE_URL}:3001/api/auth`
    : `${API_BASE_URL}/api/auth`,
  TASKS: isDevelopment 
    ? `${API_BASE_URL}:3002/api/tasks`
    : `${API_BASE_URL}/api/tasks`,
  NOTIFICATIONS: isDevelopment 
    ? `${API_BASE_URL}:3003/api/notifications`
    : `${API_BASE_URL}/api/notifications`,
};

export const AUTH_API = API_ENDPOINTS.AUTH;
export const TASKS_API = API_ENDPOINTS.TASKS;
export const NOTIFICATIONS_API = API_ENDPOINTS.NOTIFICATIONS;

export default API_ENDPOINTS;