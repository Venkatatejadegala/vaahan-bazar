import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (username, email, password) => api.post('/auth/register', { username, email, password }),
  verifyToken: () => api.get('/auth/verify'),
  logout: () => api.post('/auth/logout'),
};

// Bikes API
export const bikesAPI = {
  getBikes: () => api.get('/bikes'),
  getBikeById: (id) => api.get(`/bikes/${id}`),
  searchBikes: (filters) => api.get('/bikes/search', { params: filters }),
  compareBikes: (ids) => api.post('/bikes/compare', { ids }),
  getBrands: () => api.get('/brands'),
  getFuelTypes: () => api.get('/fuel-types'),
};

// Used Bikes API
export const usedBikesAPI = {
  getUsedBikes: () => api.get('/used'),
};

// Showrooms API
export const showroomsAPI = {
  getShowrooms: () => api.get('/showrooms'),
};

// Upcoming API
export const upcomingAPI = {
  getUpcoming: () => api.get('/upcoming'),
};

// Favorites API
export const favoritesAPI = {
  getFavorites: () => api.get('/favorites'),
  addToFavorites: (bikeId) => api.post('/favorites', { bike_id: bikeId }),
  removeFromFavorites: (bikeId) => api.delete(`/favorites/${bikeId}`),
};

// Reviews API
export const reviewsAPI = {
  getReviews: (bikeId) => api.get(`/bikes/${bikeId}/reviews`),
  addReview: (bikeId, rating, comment) => api.post('/reviews', { bike_id: bikeId, rating, comment }),
};

// Test Rides API
export const testRidesAPI = {
  bookTestRide: (showroomId, bikeId, bookingDate, bookingTime, contactNumber) => 
    api.post('/test-rides', { showroom_id: showroomId, bike_id: bikeId, booking_date: bookingDate, booking_time: bookingTime, contact_number: contactNumber }),
};

// Admin API
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  addBike: (bikeData) => api.post('/admin/bikes', bikeData),
  updateBike: (id, bikeData) => api.put(`/admin/bikes/${id}`, bikeData),
  deleteBike: (id) => api.delete(`/admin/bikes/${id}`),
};

export default api;
