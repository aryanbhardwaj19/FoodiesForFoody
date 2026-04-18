import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const registerUser = async (payload) => {
  const response = await axios.post(`${API_BASE_URL}/api/users/register`, payload);
  return response.data;
};

export const loginUser = async (payload) => {
  const response = await axios.post(`${API_BASE_URL}/api/users/login`, payload);
  return response.data;
};

export const setUserSession = (authResponse) => {
  localStorage.setItem('userToken', authResponse.token);
  localStorage.setItem('userEmail', authResponse.email);
};
