import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
const API_URL = `${API_BASE_URL}/api/foods`;

const getAuthHeaders = (isMultipart = false) => {
  const token = localStorage.getItem('adminToken');
  const headers = {};

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  if (isMultipart) {
    headers['Content-Type'] = 'multipart/form-data';
  }

  return headers;
};

// Add a new food item
export const addFood = async (foodData, image) => {
  const formData = new FormData();
  formData.append('food', JSON.stringify(foodData));
  formData.append('file', image);

  try {
    const response = await axios.post(API_URL, formData, {
      headers: getAuthHeaders(true),
    });

    return response;
  } catch (error) {
    throw error;
  }
};

// Fetch all food items
export const getFoods = async () => {
  try {
    const response = await axios.get(API_URL, { headers: getAuthHeaders() });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Fetch one food item by id
export const getFoodById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`, { headers: getAuthHeaders() });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update a food item
export const updateFood = async (id, foodData, image) => {
  const formData = new FormData();
  formData.append('food', JSON.stringify(foodData));
  if (image) {
    formData.append('file', image);
  }

  try {
    const response = await axios.put(`${API_URL}/${id}`, formData, {
      headers: getAuthHeaders(true),
    });
    return response;
  } catch (error) {
    throw error;
  }
};

// Delete a food item
export const deleteFood = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`, { headers: getAuthHeaders() });
  } catch (error) {
    throw error;
  }
};

export { API_BASE_URL };
