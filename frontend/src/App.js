import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import BikeList from './components/BikeList';
import BikeCard from './components/BikeCard';
import Login from './components/Login';
import Signup from './components/Signup';
import ProtectedRoute from './components/ProtectedRoute';
import EnhancedChatbot from './components/EnhancedChatbot';
// MockChatbot removed - using EnhancedChatbot instead
import Filters from './components/Filters';
import Compare from './components/Compare';
import EMICalculator from './components/EMICalculator';
import AdvancedEMICalculator from './components/AdvancedEMICalculator';
import FuelCostCalculator from './components/FuelCostCalculator';
import BookingForm from './components/BookingForm';
import VehicleDetails from './components/VehicleDetails';
import ReviewsRating from './components/ReviewsRating';
import FinancingTools from './components/FinancingTools';
import SellBike from './components/SellBike';
import MyListings from './components/MyListings';
import AdminSellingDashboard from './components/AdminSellingDashboard';
import ImageWithFallback from './components/ImageWithFallback';
import realAPI from './services/realApi';
import './App.css';

// Main App Content with Authentication
const AppContent = () => {
  const { loading } = useAuth();
  const [filters, setFilters] = useState({});

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* AI Chatbot */}
      <EnhancedChatbot apiKey="AIzaSyCJgSr-MkNUj6ypG-q6PXS6MESncZKj6qk" />
      
      <main>
        <Routes>
          {/* Home Page */}
          <Route path="/" element={
            <div className="container mx-auto px-4 py-8">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  Welcome to Vahan Bazar
                </h1>
                <p className="text-xl text-gray-600">
                  Your one-stop destination for two-wheelers
                </p>
              </div>
              <BikeList filters={filters} />
            </div>
          } />
          
          {/* Bikes Page */}
          <Route path="/bikes" element={
            <div className="container mx-auto px-4 py-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-6">All Bikes</h1>
              <Filters onFiltersChange={setFilters} />
              <BikeList filters={filters} />
            </div>
          } />
          
          <Route path="/bikes/:id" element={<BikeDetails />} />
          
          {/* Used Bikes Page */}
          <Route path="/used-bikes" element={
            <div className="container mx-auto px-4 py-8">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Used Bikes Marketplace</h1>
                <p className="text-lg text-gray-600">Find great deals on pre-owned two-wheelers</p>
              </div>
              <UsedBikesList />
            </div>
          } />
          
          {/* Showrooms Page */}
          <Route path="/showrooms" element={
            <div className="container mx-auto px-4 py-8">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Authorized Showrooms</h1>
                <p className="text-lg text-gray-600">Visit our showrooms for test rides and expert advice</p>
              </div>
              <ShowroomsList />
            </div>
          } />
          
          {/* Upcoming Page */}
          <Route path="/upcoming" element={
            <div className="container mx-auto px-4 py-8">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Upcoming Launches</h1>
                <p className="text-lg text-gray-600">Get ready for the next generation of two-wheelers</p>
              </div>
              <UpcomingList />
            </div>
          } />
          
          {/* Compare Page */}
          <Route path="/compare" element={
            <div className="container mx-auto px-4 py-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-6">Compare Bikes</h1>
              <Compare />
            </div>
          } />
          
          {/* EMI Calculator */}
          <Route path="/emi-calculator" element={
            <div className="container mx-auto px-4 py-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-6">EMI Calculator</h1>
              <EMICalculator />
            </div>
          } />
          
          {/* Advanced EMI Calculator */}
          <Route path="/advanced-emi-calculator" element={<AdvancedEMICalculator />} />
          
          {/* Vehicle Details */}
          <Route path="/vehicle/:id" element={<VehicleDetailsWrapper />} />
          
          {/* Financing Tools */}
          <Route path="/financing" element={<FinancingTools />} />
          
          {/* Reviews */}
          <Route path="/reviews/:vehicleId" element={<ReviewsWrapper />} />
          
          {/* Fuel Cost Calculator */}
          <Route path="/fuel-calculator" element={
            <div className="container mx-auto px-4 py-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-6">Fuel Cost Calculator</h1>
              <FuelCostCalculator />
            </div>
          } />
          
          {/* Auth Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Protected Routes */}
          <Route path="/favorites" element={
            <ProtectedRoute>
              <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">My Favorites</h1>
                <FavoritesList />
              </div>
            </ProtectedRoute>
          } />
          
          <Route path="/profile" element={
            <ProtectedRoute>
              <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Profile Settings</h1>
                <ProfileSettings />
              </div>
            </ProtectedRoute>
          } />
          
          <Route path="/admin" element={
            <ProtectedRoute requireAdmin>
              <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
                <AdminDashboard />
              </div>
            </ProtectedRoute>
          } />
          
          {/* Admin Selling Dashboard */}
          <Route path="/admin/selling" element={
            <ProtectedRoute requireAdmin>
              <AdminSellingDashboard />
            </ProtectedRoute>
          } />
          
          {/* User Selling Routes */}
          <Route path="/sell-bike" element={
            <ProtectedRoute>
              <SellBike />
            </ProtectedRoute>
          } />
          
          <Route path="/my-listings" element={
            <ProtectedRoute>
              <MyListings />
            </ProtectedRoute>
          } />
          
          {/* Test Page */}
          <Route path="/test" element={<TestPage />} />
          
          {/* 404 Route */}
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
                <p className="text-xl text-gray-600 mb-4">Page not found</p>
                <Link to="/" className="text-blue-600 hover:text-blue-800">Go back home</Link>
              </div>
            </div>
          } />
        </Routes>
      </main>
      <Toaster position="top-right" />
    </div>
  );
};

// Favorites List Component
const FavoritesList = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      const fetchFavorites = async () => {
        try {
          const data = await realAPI.getFavorites();
          setFavorites(data);
        } catch (error) {
          console.error('Error fetching favorites:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchFavorites();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Please login to view your favorites.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading favorites...</span>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No favorites yet. Start adding bikes to your favorites!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {favorites.map(bike => (
        <BikeCard key={bike.id} bike={bike} />
      ))}
    </div>
  );
};

// Used Bikes List Component
const UsedBikesList = () => {
  const [usedBikes, setUsedBikes] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState('');

  useEffect(() => {
    fetchUsedBikes();
    fetchLocations();
  }, [selectedLocation]);

  const fetchUsedBikes = async () => {
    try {
      setLoading(true);
      const url = selectedLocation 
        ? `http://localhost:5000/api/used?location=${encodeURIComponent(selectedLocation)}`
        : 'http://localhost:5000/api/used';
      
      const response = await fetch(url);
      if (response.ok) {
        const bikes = await response.json();
        setUsedBikes(bikes);
        setError(null);
      } else {
        throw new Error('Failed to fetch used bikes');
      }
    } catch (error) {
      console.error('Error fetching used bikes:', error);
      setError('Failed to load used bikes');
    } finally {
      setLoading(false);
    }
  };

  const fetchLocations = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/locations');
      if (response.ok) {
        const locationData = await response.json();
        setLocations(locationData);
      }
    } catch (error) {
      console.error('Error fetching locations:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading used bikes...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">❌ {error}</div>
        <button 
          onClick={() => window.location.reload()} 
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (usedBikes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-600 mb-4">🏍️ No used bikes available at the moment</div>
        <p className="text-gray-500">Check back later for new listings!</p>
      </div>
    );
  }

  return (
    <div>
      {/* Location Filter */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <label className="text-sm font-medium text-gray-700">Filter by Location:</label>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Locations</option>
            {locations.map((location) => (
              <option key={location.name} value={location.name}>
                {location.name} ({location.count} bikes)
              </option>
            ))}
          </select>
          <div className="text-sm text-gray-600">
            Showing {usedBikes.length} bikes
            {selectedLocation && ` in ${selectedLocation}`}
          </div>
        </div>
      </div>

      {/* Used Bikes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {usedBikes.map(bike => (
          <div key={`${bike.source}-${bike.id}`} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-48 bg-gray-200 relative">
              <ImageWithFallback
                src={bike.image}
                alt={bike.name}
                className="w-full h-full"
                fallbackSrc={`https://via.placeholder.com/400x300/cccccc/666666?text=${encodeURIComponent(bike.name)}`}
              />
              <div className="absolute top-2 right-2 flex gap-1">
                <div className={`px-2 py-1 rounded text-xs font-bold ${
                  bike.source === 'user' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                }`}>
                  {bike.source === 'user' ? 'USER' : 'USED'}
                </div>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{bike.name}</h3>
              <p className="text-green-600 font-bold text-xl mb-3">₹{bike.price.toLocaleString()}</p>
              <div className="text-sm text-gray-600 space-y-1 mb-3">
                <div className="flex justify-between">
                  <span>Brand:</span>
                  <span className="font-medium">{bike.brand}</span>
                </div>
                <div className="flex justify-between">
                  <span>Fuel:</span>
                  <span className="font-medium">{bike.fuelType}</span>
                </div>
                <div className="flex justify-between">
                  <span>Mileage:</span>
                  <span className="font-medium">{bike.mileage} km/l</span>
                </div>
                <div className="flex justify-between">
                  <span>Seller:</span>
                  <span className="font-medium">{bike.seller || 'Private Seller'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Year:</span>
                  <span className="font-medium">{bike.year_of_purchase}</span>
                </div>
                <div className="flex justify-between">
                  <span>Condition:</span>
                  <span className="text-yellow-500">{'★'.repeat(bike.condition_rating)}</span>
                </div>
                {bike.location && (
                  <div className="flex justify-between">
                    <span>Location:</span>
                    <span className="font-medium">{bike.location}</span>
                  </div>
                )}
              </div>
              <p className="text-sm text-gray-700 mb-4 line-clamp-2">{bike.description}</p>
              <div className="space-y-2">
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                  📞 Contact Seller
                </button>
                {bike.source === 'user' && (
                  <div className="text-xs text-green-600 text-center">
                    ✓ Verified by Admin
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Showrooms List Component
const ShowroomsList = () => {
  const [showrooms, setShowrooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchShowrooms = async () => {
      try {
        const data = await realAPI.getShowrooms();
        setShowrooms(data);
        setError(null);
      } catch (error) {
        console.error('Error fetching showrooms:', error);
        setError('Failed to load showrooms');
      } finally {
        setLoading(false);
      }
    };
    fetchShowrooms();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading showrooms...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">❌ {error}</div>
        <button 
          onClick={() => window.location.reload()} 
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (showrooms.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-600 mb-4">🏪 No showrooms available at the moment</div>
        <p className="text-gray-500">Check back later for new showroom listings!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {showrooms.map(showroom => (
        <div key={showroom.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-2xl">🏪</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">{showroom.name}</h3>
          </div>
          
          <div className="space-y-3 text-gray-600 mb-4">
            <div className="flex items-start">
              <span className="text-blue-500 mr-2">📍</span>
              <span className="text-sm">{showroom.address}</span>
            </div>
            <div className="flex items-center">
              <span className="text-blue-500 mr-2">📞</span>
              <span className="text-sm font-medium">{showroom.contact}</span>
            </div>
            <div className="flex items-center">
              <span className="text-blue-500 mr-2">🏙️</span>
              <span className="text-sm">{showroom.city}, {showroom.state} - {showroom.pincode}</span>
            </div>
          </div>
          
          <div className="mb-4">
            <h4 className="font-medium text-gray-900 mb-3">Available Services:</h4>
            <div className="flex flex-wrap gap-2">
              {showroom.services.map((service, index) => (
                <span key={index} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                  {service}
                </span>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
              🚗 Book Test Ride
            </button>
            <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors">
              📍 Get Directions
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

// Upcoming List Component
const UpcomingList = () => {
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUpcoming = async () => {
      try {
        const data = await realAPI.getUpcoming();
        setUpcoming(data);
        setError(null);
      } catch (error) {
        console.error('Error fetching upcoming launches:', error);
        setError('Failed to load upcoming launches');
      } finally {
        setLoading(false);
      }
    };
    fetchUpcoming();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading upcoming launches...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">❌ {error}</div>
        <button 
          onClick={() => window.location.reload()} 
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (upcoming.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-600 mb-4">🚀 No upcoming launches at the moment</div>
        <p className="text-gray-500">Check back later for exciting new launches!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {upcoming.map(launch => (
        <div key={launch.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="h-48 bg-gray-200 relative">
            {launch.image ? (
              <img
                src={launch.image}
                alt={launch.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x300?text=Coming+Soon';
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl text-gray-400">
                🚀
              </div>
            )}
            <div className="absolute top-2 right-2 bg-purple-500 text-white px-2 py-1 rounded text-xs font-bold">
              UPCOMING
            </div>
          </div>
          <div className="p-6">
            <div className="flex items-center mb-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-2">
                <span className="text-green-600 text-sm">⚡</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">{launch.name}</h3>
            </div>
            
            <p className="text-blue-600 font-bold text-lg mb-3">
              Expected Price: ₹{launch.expected_price?.toLocaleString()}
            </p>
            
            <div className="text-sm text-gray-600 space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Brand:</span>
                <span className="font-medium">{launch.brand}</span>
              </div>
              <div className="flex justify-between">
                <span>Launch Date:</span>
                <span className="font-medium text-green-600">
                  {new Date(launch.launch_date).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Days to Launch:</span>
                <span className="font-medium text-orange-600">
                  {Math.ceil((new Date(launch.launch_date) - new Date()) / (1000 * 60 * 60 * 24))} days
                </span>
              </div>
            </div>
            
            <p className="text-sm text-gray-700 mb-4 line-clamp-3">{launch.description}</p>
            
            <div className="space-y-2">
              <button className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors">
                🔔 Get Notified
              </button>
              <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors">
                📋 Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Profile Settings Component
const ProfileSettings = () => {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(formData);
      // Show success message (you can use toast here)
      alert('Profile updated successfully!');
    } catch (error) {
      alert('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Settings</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Update Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

// Bike Details Component
const BikeDetails = () => {
  const { id } = useParams();
  const [bike, setBike] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchBikeDetails = async () => {
      try {
        setLoading(true);
        const bikes = await realAPI.getBikes();
        const foundBike = bikes.find(b => b.id === parseInt(id));
        
        if (!foundBike) {
          setError('Bike not found');
          return;
        }
        
        setBike(foundBike);
        setError(null);
      } catch (error) {
        console.error('Error fetching bike details:', error);
        setError('Failed to load bike details');
      } finally {
        setLoading(false);
      }
    };

    fetchBikeDetails();
  }, [id]);

  const handleAddToFavorites = async () => {
    if (!isAuthenticated) {
      alert('Please login to add favorites');
      return;
    }

    try {
      await realAPI.addToFavorites(bike.id);
      setIsFavorite(true);
      alert('Added to favorites!');
    } catch (error) {
      alert(error.message || 'Failed to add to favorites');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading bike details...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">❌ {error}</div>
        <Link 
          to="/bikes" 
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Back to Bikes
        </Link>
      </div>
    );
  }

  if (!bike) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-600 mb-4">🚫 Bike not found</div>
        <Link 
          to="/bikes" 
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Back to Bikes
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex mb-8" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-3">
          <li className="inline-flex items-center">
            <Link to="/" className="text-gray-700 hover:text-blue-600">
              🏠 Home
            </Link>
          </li>
          <li>
            <div className="flex items-center">
              <span className="text-gray-400 mx-2">/</span>
              <Link to="/bikes" className="text-gray-700 hover:text-blue-600">
                Bikes
              </Link>
            </div>
          </li>
          <li aria-current="page">
            <div className="flex items-center">
              <span className="text-gray-400 mx-2">/</span>
              <span className="text-gray-500">{bike.name}</span>
            </div>
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bike Images */}
        <div className="space-y-4">
          <div className="aspect-w-16 aspect-h-12 bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={bike.image}
              alt={bike.name}
              className="w-full h-96 object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x400?text=No+Image';
              }}
            />
          </div>
          
          {/* Additional Images Placeholder */}
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((index) => (
              <div key={index} className="aspect-w-1 aspect-h-1 bg-gray-200 rounded-lg overflow-hidden">
                <img
                  src={bike.image}
                  alt={`${bike.name} view ${index}`}
                  className="w-full h-20 object-cover cursor-pointer hover:opacity-75"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/150x100?text=View+' + index;
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bike Information */}
        <div className="space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{bike.name}</h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                bike.fuelType === 'Electric' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {bike.fuelType}
              </span>
            </div>
            <p className="text-lg text-gray-600">{bike.brand}</p>
            <div className="text-3xl font-bold text-green-600 mt-2">
              ₹{bike.price?.toLocaleString()}
            </div>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">Mileage</div>
              <div className="text-xl font-semibold">{bike.mileage} km/l</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">Fuel Type</div>
              <div className="text-xl font-semibold">{bike.fuelType}</div>
            </div>
          </div>

          {/* Description */}
          {bike.description && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 leading-relaxed">{bike.description}</p>
            </div>
          )}

          {/* Specifications */}
          {bike.specifications && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(bike.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600 capitalize">
                      {key.replace('_', ' ')}:
                    </span>
                    <span className="font-medium text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-4">
            <div className="flex space-x-4">
              <button
                onClick={handleAddToFavorites}
                className="flex-1 bg-red-600 text-white py-3 px-6 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center"
              >
                ❤️ Add to Favorites
              </button>
              <button
                onClick={() => setShowBookingForm(true)}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
              >
                🏍️ Book Test Ride
              </button>
            </div>
            
            <div className="flex space-x-4">
              <button className="flex-1 bg-gray-200 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors">
                💬 Get Quote
              </button>
              <button className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors">
                📞 Contact Dealer
              </button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">📋 What's Included</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✅ Manufacturer Warranty</li>
              <li>✅ Free First Service</li>
              <li>✅ Roadside Assistance</li>
              <li>✅ Insurance Assistance</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Booking Form Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Book Test Ride</h3>
              <button
                onClick={() => setShowBookingForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <BookingForm 
              bikeId={bike.id}
              bikeName={bike.name}
              onClose={() => setShowBookingForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

// Admin Dashboard Component
const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, bikesData] = await Promise.all([
          realAPI.getAdminStats(),
          realAPI.getBikes()
        ]);
        setStats(statsData);
        setBikes(bikesData);
      } catch (error) {
        console.error('Error fetching admin data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading admin dashboard...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-3xl font-bold text-blue-600">{stats?.totalBikes || 0}</div>
          <div className="text-gray-600">Total Bikes</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-3xl font-bold text-green-600">{stats?.totalUsers || 0}</div>
          <div className="text-gray-600">Total Users</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-3xl font-bold text-yellow-600">{stats?.totalReviews || 0}</div>
          <div className="text-gray-600">Total Reviews</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-3xl font-bold text-purple-600">{stats?.totalBookings || 0}</div>
          <div className="text-gray-600">Test Ride Bookings</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Bikes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bikes.slice(0, 6).map(bike => (
            <div key={bike.id} className="border rounded-lg p-4">
              <img 
                src={bike.image} 
                alt={bike.name}
                className="w-full h-32 object-cover rounded mb-2"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                }}
              />
              <h4 className="font-semibold">{bike.name}</h4>
              <p className="text-green-600 font-bold">₹{bike.price?.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Vehicle Details Wrapper
const VehicleDetailsWrapper = () => {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const bikes = await realAPI.getBikes();
        const foundVehicle = bikes.find(b => b.id === parseInt(id));
        setVehicle(foundVehicle);
      } catch (error) {
        console.error('Error fetching vehicle:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicle();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading vehicle details...</span>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Vehicle not found</h1>
        <Link to="/" className="text-blue-600 hover:text-blue-800">Go back home</Link>
      </div>
    );
  }

  return <VehicleDetails vehicle={vehicle} />;
};

// Reviews Wrapper
const ReviewsWrapper = () => {
  const { vehicleId } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const bikes = await realAPI.getBikes();
        const foundVehicle = bikes.find(b => b.id === parseInt(vehicleId));
        setVehicle(foundVehicle);
      } catch (error) {
        console.error('Error fetching vehicle:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicle();
  }, [vehicleId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading reviews...</span>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Vehicle not found</h1>
        <Link to="/" className="text-blue-600 hover:text-blue-800">Go back home</Link>
      </div>
    );
  }

  return <ReviewsRating vehicleId={vehicleId} vehicleName={vehicle.name} />;
};

// Simple Test Page Component
const TestPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-blue-600">🏍️ Vahan Bazar</h1>
            <Link to="/" className="text-gray-700 hover:text-blue-600">← Back to Home</Link>
          </div>
          </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">🧪 Test Page</h1>
          
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">✅ React App Status</h2>
              <p className="text-green-600 font-medium">✓ React is working correctly!</p>
              <p className="text-green-600 font-medium">✓ Tailwind CSS is working!</p>
              <p className="text-green-600 font-medium">✓ React Router is working!</p>
              <p className="text-green-600 font-medium">✓ Components are rendering!</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">🎯 Interactive Tests</h2>
              <div className="space-y-4">
              <button 
                  onClick={() => alert('Alert test successful!')}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
              >
                  Test Alert
              </button>
              <button 
                  onClick={() => console.log('Console test successful!')}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700"
              >
                  Test Console Log
              </button>
              <button 
                  onClick={() => {
                    const colors = ['bg-red-100', 'bg-blue-100', 'bg-green-100', 'bg-yellow-100'];
                    const randomColor = colors[Math.floor(Math.random() * colors.length)];
                    document.body.className = randomColor;
                    setTimeout(() => document.body.className = 'bg-gray-50', 1000);
                  }}
                  className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
                >
                  Test DOM Manipulation
                        </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">📱 Responsive Test</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-100 p-4 rounded text-center">
                  <div className="font-bold">Mobile</div>
                  <div className="text-sm">Single column</div>
          </div>
                <div className="bg-green-100 p-4 rounded text-center">
                  <div className="font-bold">Tablet</div>
                  <div className="text-sm">Multiple columns</div>
        </div>
                <div className="bg-purple-100 p-4 rounded text-center">
                  <div className="font-bold">Desktop</div>
                  <div className="text-sm">Full layout</div>
    </div>
          </div>
              </div>
              </div>
            </div>
      </main>
    </div>
  );
};

// Main App Component
function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}


export default App;
