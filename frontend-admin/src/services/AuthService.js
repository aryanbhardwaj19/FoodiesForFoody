import axios from 'axios';
import { API_BASE_URL } from './Foodservice';

const AUTH_LOGIN_URL = `${API_BASE_URL}/api/auth/login`;

export const loginAdmin = async (email, password) => {
  const response = await axios.post(AUTH_LOGIN_URL, { email, password });
  return response.data;
};

export const setAdminSession = (authResponse) => {
  localStorage.setItem('adminToken', authResponse.token);
  localStorage.setItem('adminEmail', authResponse.email);
};

export const clearAdminSession = () => {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminEmail');
};

export const isAdminAuthenticated = () => !!localStorage.getItem('adminToken');
