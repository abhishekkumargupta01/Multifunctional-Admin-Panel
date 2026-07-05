import axios from 'axios';

const api = axios.create({
  baseURL: typeof window !== 'undefined' ? '' : 'http://localhost:3000', // Handle SSR / Client environments
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

// Request interceptor (could add auth token headers if needed)
api.interceptors.request.use(
  (config) => {
    // If you have a token in localStorage, you can attach it here
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('admin_user');
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          if (user?.token) {
            config.headers.Authorization = `Bearer ${user.token}`;
          }
        } catch {
          // ignore
        }
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const customError = {
      message: error.response?.data?.message || error.message || 'Something went wrong',
      status: error.response?.status || 500,
    };
    return Promise.reject(customError);
  }
);

export default api;
