import axios from '../axiosConfig';
import { logError } from '../utils/logger';

// CHANGE: Added authentication service for user login and token management
export const login = async (username: string, password: string) => {
  try {
    const response = await axios.post('/auth/login', { username, password });
    const { token } = response.data;
    localStorage.setItem('authToken', token); // CHANGE: Store token securely
    return token;
  } catch (error) {
    logError('Login failed');
    throw error;
  }
};

export const logout = () => {
  localStorage.removeItem('authToken'); // CHANGE: Clear token on logout
};

export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('authToken');
};