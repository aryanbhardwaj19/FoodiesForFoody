import axios from 'axios';
import { API_BASE_URL } from './Foodservice';

const API_URL = `${API_BASE_URL}/api/orders`;

const getAuthHeaders = () => {
  const token = localStorage.getItem('adminToken');
  if (!token) {
    return {};
  }
  return {
    Authorization: `Bearer ${token}`,
  };
};

export const getOrders = async () => {
  const response = await axios.get(API_URL, { headers: getAuthHeaders() });
  return response.data;
};
