import api from './api';

export const authService = {
  // Login user
  login: async (credentials) => {
    console.log('AuthService login called with:', credentials);
    const response = await api.post('/auth/login', credentials);
    console.log('AuthService login response:', response);
    console.log('AuthService login response.data:', response.data);
    // Return the full response object, not just response.data
    return response;
  },

  // Register user
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response;
  },

  // Logout user
  logout: async () => {
    const response = await api.post('/auth/logout');
    return response;
  },

  // Get current user
  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response;
  },

  // Refresh token
  refreshToken: async (refreshTokenData) => {
    const response = await api.post('/auth/refresh', refreshTokenData);
    return response;
  },

  // Change password
  changePassword: async (passwordData) => {
    const response = await api.post('/auth/change-password', passwordData);
    return response;
  },

  // Forgot password
  forgotPassword: async (email) => {
    const response = await api.post('/auth/forgot-password', { email });
    return response;
  },

  // Reset password
  resetPassword: async (token, password) => {
    const response = await api.post('/auth/reset-password', { token, password });
    return response;
  },
}; 