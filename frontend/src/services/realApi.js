import { bikesAPI, usedBikesAPI, showroomsAPI, upcomingAPI, favoritesAPI, adminAPI, authAPI } from './api';

// Real API class that uses the backend
class RealAPI {
  constructor() {
    this.currentUser = null;
  }

  // Authentication methods
  async login(email, password) {
    try {
      const response = await authAPI.login(email, password);
      
      if (response.data.success) {
        this.currentUser = response.data.user;
        return {
          success: true,
          token: response.data.token,
          user: response.data.user
        };
      }
      
      return {
        success: false,
        error: response.data.error
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Login failed'
      };
    }
  }

  async register(username, email, password) {
    try {
      const response = await authAPI.register(username, email, password);
      
      if (response.data.success) {
        this.currentUser = response.data.user;
        return {
          success: true,
          token: response.data.token,
          user: response.data.user
        };
      }
      
      return {
        success: false,
        error: response.data.error
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Registration failed'
      };
    }
  }

  async verifyToken() {
    try {
      const response = await authAPI.verifyToken();
      return {
        valid: response.data.success,
        user: response.data.user
      };
    } catch (error) {
      return {
        valid: false,
        user: null
      };
    }
  }

  async logout() {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
    this.currentUser = null;
  }

  // Bikes API
  async getBikes() {
    try {
      const response = await bikesAPI.getBikes();
      return response.data;
    } catch (error) {
      console.error('Error fetching bikes:', error);
      return [];
    }
  }

  async getBikeById(id) {
    try {
      const response = await bikesAPI.getBikeById(id);
      return response.data;
    } catch (error) {
      console.error('Error fetching bike:', error);
      return null;
    }
  }

  async searchBikes(filters) {
    try {
      const response = await bikesAPI.searchBikes(filters);
      return response.data;
    } catch (error) {
      console.error('Error searching bikes:', error);
      return [];
    }
  }

  // Used bikes API
  async getUsedBikes() {
    try {
      const response = await usedBikesAPI.getUsedBikes();
      return response.data;
    } catch (error) {
      console.error('Error fetching used bikes:', error);
      return [];
    }
  }

  // Showrooms API
  async getShowrooms() {
    try {
      const response = await showroomsAPI.getShowrooms();
      return response.data;
    } catch (error) {
      console.error('Error fetching showrooms:', error);
      return [];
    }
  }

  // Upcoming launches API
  async getUpcoming() {
    try {
      const response = await upcomingAPI.getUpcoming();
      return response.data;
    } catch (error) {
      console.error('Error fetching upcoming launches:', error);
      return [];
    }
  }

  // Favorites API
  async getFavorites() {
    try {
      const response = await favoritesAPI.getFavorites();
      return response.data;
    } catch (error) {
      console.error('Error fetching favorites:', error);
      return [];
    }
  }

  async addToFavorites(bikeId) {
    try {
      await favoritesAPI.addToFavorites(bikeId);
      return { success: true };
    } catch (error) {
      console.error('Error adding to favorites:', error);
      throw new Error(error.response?.data?.error || 'Failed to add to favorites');
    }
  }

  async removeFromFavorites(bikeId) {
    try {
      await favoritesAPI.removeFromFavorites(bikeId);
      return { success: true };
    } catch (error) {
      console.error('Error removing from favorites:', error);
      throw new Error('Failed to remove from favorites');
    }
  }

  // Admin API
  async getAdminStats() {
    try {
      const response = await adminAPI.getStats();
      return response.data;
    } catch (error) {
      console.error('Error fetching admin stats:', error);
      return {
        totalBikes: 0,
        totalUsers: 0,
        totalReviews: 0,
        totalBookings: 0
      };
    }
  }

  // Reviews API - connected to backend
  async getReviews(bikeId) {
    try {
      const response = await fetch(`http://localhost:5000/api/reviews/bike/${bikeId}`);
      if (response.ok) {
        const data = await response.json();
        return data.reviews || [];
      }
      return [];
    } catch (error) {
      console.error('Error fetching reviews:', error);
      return [];
    }
  }

  async addReview(bikeId, rating, comment) {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          bike_id: bikeId,
          rating: rating,
          comment: comment
        })
      });
      
      if (response.ok) {
        return { success: true };
      } else {
        throw new Error('Failed to add review');
      }
    } catch (error) {
      console.error('Error adding review:', error);
      throw error;
    }
  }

  // Test ride bookings - connected to backend
  async bookTestRide(showroomId, bikeId, bookingDate, bookingTime, contactNumber) {
    try {
      const response = await fetch('http://localhost:5000/api/admin/book-test-ride', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          showroom_id: showroomId,
          bike_id: bikeId,
          booking_date: bookingDate,
          booking_time: bookingTime,
          contact_number: contactNumber
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        return { success: true, booking_id: data.booking_id || Date.now() };
      } else {
        throw new Error('Failed to book test ride');
      }
    } catch (error) {
      console.error('Error booking test ride:', error);
      throw error;
    }
  }

  async getBrands() {
    try {
      const response = await fetch('http://localhost:5000/api/bikes');
      const bikes = await response.json();
      const brands = [...new Set(bikes.map(bike => bike.brand))];
      return brands;
    } catch (error) {
      console.error('Error fetching brands:', error);
      return [];
    }
  }

  async getFuelTypes() {
    try {
      const response = await fetch('http://localhost:5000/api/bikes');
      const bikes = await response.json();
      const fuelTypes = [...new Set(bikes.map(bike => bike.fuelType))];
      return fuelTypes;
    } catch (error) {
      console.error('Error fetching fuel types:', error);
      return [];
    }
  }

  async compareBikes(bikeIds) {
    try {
      const response = await fetch('http://localhost:5000/api/bikes/compare', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ids: bikeIds }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to compare bikes');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error comparing bikes:', error);
      throw error;
    }
  }
}

// Export singleton instance
export default new RealAPI();
