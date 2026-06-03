import React, { useState } from 'react';
import { 
  Heart, 
  Share2, 
  Download, 
  Star, 
  MapPin, 
  Phone, 
  MessageCircle,
  Calendar,
  Gauge,
  Fuel,
  Settings,
  Shield,
  Award,
  TrendingUp,
  Users,
  Eye,
  ThumbsUp,
  ChevronRight,
  Play,
  Image as ImageIcon
} from 'lucide-react';
import toast from 'react-hot-toast';
import ReviewsRating from './ReviewsRating';

const VehicleDetails = ({ vehicle }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');
  const [isFavorite, setIsFavorite] = useState(false);
  const [showAllSpecs, setShowAllSpecs] = useState(false);
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  const images = [
    vehicle.image,
    vehicle.image, // In real app, these would be different images
    vehicle.image,
    vehicle.image,
    vehicle.image
  ];

  const specifications = {
    'Engine & Performance': {
      'Engine Type': vehicle.specifications?.engine || 'Single Cylinder, 4-Stroke',
      'Displacement': vehicle.specifications?.engine || '109cc',
      'Max Power': vehicle.specifications?.power || '8.31 PS @ 7000 rpm',
      'Max Torque': vehicle.specifications?.torque || '8.79 Nm @ 5500 rpm',
      'Cooling System': 'Air Cooled',
      'Starting System': 'Electric Start / Kick Start',
      'Fuel System': 'Carburetor',
      'Compression Ratio': '9.5:1'
    },
    'Transmission & Drivetrain': {
      'Transmission': vehicle.specifications?.transmission || 'CVT',
      'Gearbox': 'Automatic',
      'Clutch': 'Automatic',
      'Drive Type': 'Belt Drive'
    },
    'Brakes & Suspension': {
      'Front Brake': vehicle.specifications?.brakes || 'Drum',
      'Rear Brake': 'Drum',
      'Front Suspension': 'Telescopic Fork',
      'Rear Suspension': 'Single Shock Absorber',
      'ABS': 'No'
    },
    'Dimensions & Weight': {
      'Length': '1800 mm',
      'Width': '700 mm',
      'Height': '1150 mm',
      'Wheelbase': '1260 mm',
      'Ground Clearance': '160 mm',
      'Kerb Weight': '110 kg',
      'Fuel Tank Capacity': '5.3 L'
    },
    'Wheels & Tyres': {
      'Front Tyre': '90/90-12',
      'Rear Tyre': '90/90-12',
      'Front Wheel': vehicle.specifications?.wheels || '12 inch',
      'Rear Wheel': '12 inch',
      'Tubeless Tyres': 'Yes'
    },
    'Electrical': {
      'Battery': '12V 4Ah',
      'Headlight': 'LED',
      'Taillight': 'LED',
      'Indicators': 'LED',
      'Instrument Cluster': 'Digital',
      'USB Charging': 'Yes'
    }
  };

  const features = [
    'LED Headlight', 'Digital Instrument Cluster', 'Mobile App Connectivity',
    'USB Charging Port', 'Under Seat Storage', 'Electric Start',
    'Kick Start', 'Tubeless Tyres', 'Alloy Wheels', 'Front Disc Brake',
    'Rear Disc Brake', 'CBS (Combi Brake System)', 'Side Stand Indicator',
    'Low Fuel Indicator', 'Service Reminder', 'Clock', 'Trip Meter'
  ];

  const reviews = [
    {
      id: 1,
      user: 'Rajesh Kumar',
      rating: 5,
      date: '2024-01-15',
      title: 'Excellent for daily commuting',
      comment: 'Great fuel efficiency and smooth ride. Perfect for city traffic. Maintenance is also very low.',
      verified: true,
      helpful: 12
    },
    {
      id: 2,
      user: 'Priya Sharma',
      rating: 4,
      date: '2024-01-10',
      title: 'Good value for money',
      comment: 'Reliable bike with good build quality. The LED headlight is a great addition.',
      verified: true,
      helpful: 8
    }
  ];

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: vehicle.name,
        text: `Check out this ${vehicle.name} on Vahan Bazar`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  const handleDownloadBrochure = () => {
    toast.success('Brochure download started');
  };

  const handleTestRide = () => {
    toast.success('Test ride booking initiated');
  };

  const handleGetQuote = () => {
    toast.success('Quote request sent to dealer');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex mb-6 text-sm">
        <span className="text-gray-500">Home</span>
        <ChevronRight className="h-4 w-4 mx-2 text-gray-400" />
        <span className="text-gray-500">Bikes</span>
        <ChevronRight className="h-4 w-4 mx-2 text-gray-400" />
        <span className="text-gray-500">{vehicle.brand}</span>
        <ChevronRight className="h-4 w-4 mx-2 text-gray-400" />
        <span className="text-gray-900">{vehicle.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Images */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Main Image */}
            <div className="aspect-w-16 aspect-h-12 bg-gray-200">
              <img
                src={images[selectedImage]}
                alt={vehicle.name}
                className="w-full h-96 object-cover"
              />
            </div>
            
            {/* Thumbnail Images */}
            <div className="grid grid-cols-5 gap-2 p-4">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-w-1 aspect-h-1 rounded-lg overflow-hidden ${
                    selectedImage === index ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  <img
                    src={img}
                    alt={`${vehicle.name} view ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Video Placeholder */}
            <div className="p-4 border-t border-gray-200">
              <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-800">
                <Play className="h-4 w-4" />
                <span>Watch Video Review</span>
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-6 bg-white rounded-lg shadow-lg">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8 px-6">
                {['Overview', 'Specifications', 'Features', 'Reviews'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab.toLowerCase())}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.toLowerCase()
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Description</h3>
                    <p className="text-gray-700 leading-relaxed">
                      {vehicle.description || `The ${vehicle.name} is a perfect blend of style, performance, and reliability. Designed for the modern rider, it offers excellent fuel efficiency, comfortable riding experience, and advanced features that make every journey enjoyable.`}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Key Highlights</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3">
                        <Fuel className="h-5 w-5 text-green-600" />
                        <span>Excellent fuel efficiency: {vehicle.mileage} km/l</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Settings className="h-5 w-5 text-blue-600" />
                        <span>Low maintenance cost</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Shield className="h-5 w-5 text-purple-600" />
                        <span>3-year warranty</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Award className="h-5 w-5 text-yellow-600" />
                        <span>BS6 compliant</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Specifications Tab */}
              {activeTab === 'specifications' && (
                <div className="space-y-6">
                  {Object.entries(specifications).map(([category, specs]) => (
                    <div key={category}>
                      <h3 className="text-lg font-semibold mb-3">{category}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(specs).slice(0, showAllSpecs ? undefined : 4).map(([key, value]) => (
                          <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-gray-600">{key}:</span>
                            <span className="font-medium">{value}</span>
                          </div>
                        ))}
                      </div>
                      {Object.keys(specs).length > 4 && (
                        <button
                          onClick={() => setShowAllSpecs(!showAllSpecs)}
                          className="text-blue-600 hover:text-blue-800 text-sm mt-2"
                        >
                          {showAllSpecs ? 'Show Less' : 'Show More'}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Features Tab */}
              {activeTab === 'features' && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Features & Equipment</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {features.slice(0, showAllFeatures ? undefined : 12).map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  {features.length > 12 && (
                    <button
                      onClick={() => setShowAllFeatures(!showAllFeatures)}
                      className="text-blue-600 hover:text-blue-800 text-sm mt-4"
                    >
                      {showAllFeatures ? 'Show Less' : `Show All ${features.length} Features`}
                    </button>
                  )}
                </div>
              )}

              {/* Reviews Tab */}
              {activeTab === 'reviews' && (
                <ReviewsRating 
                  bikeId={vehicle.id} 
                  vehicleName={vehicle.name}
                />
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Price & Actions */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{vehicle.name}</h1>
              <p className="text-gray-600">{vehicle.brand}</p>
              <div className="text-3xl font-bold text-green-600 mt-4">
                ₹{vehicle.price?.toLocaleString()}
              </div>
              <p className="text-sm text-gray-500 mt-1">Ex-showroom price</p>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleTestRide}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                🏍️ Book Test Ride
              </button>
              <button
                onClick={handleGetQuote}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                💬 Get Best Quote
              </button>
              <button
                onClick={handleDownloadBrochure}
                className="w-full bg-gray-600 text-white py-3 px-4 rounded-lg hover:bg-gray-700 transition-colors font-semibold flex items-center justify-center space-x-2"
              >
                <Download className="h-4 w-4" />
                <span>Download Brochure</span>
              </button>
            </div>

            <div className="flex space-x-2 mt-4">
              <button
                onClick={handleFavorite}
                className={`flex-1 py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2 ${
                  isFavorite 
                    ? 'bg-red-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                <span>{isFavorite ? 'Favorited' : 'Add to Favorites'}</span>
              </button>
              <button
                onClick={handleShare}
                className="flex-1 py-2 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
              >
                <Share2 className="h-4 w-4" />
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Mileage</span>
                <span className="font-semibold">{vehicle.mileage} km/l</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Fuel Type</span>
                <span className="font-semibold">{vehicle.fuelType}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Engine</span>
                <span className="font-semibold">{vehicle.specifications?.engine || '109cc'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Transmission</span>
                <span className="font-semibold">{vehicle.specifications?.transmission || 'CVT'}</span>
              </div>
            </div>
          </div>

          {/* Dealer Info */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Nearest Dealers</h3>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  <span className="font-semibold">Honda Showroom</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">123 MG Road, Bangalore</p>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-green-600" />
                  <span className="text-sm">080-12345678</span>
                </div>
                <button className="mt-2 text-blue-600 text-sm hover:text-blue-800">
                  View Details
                </button>
              </div>
            </div>
          </div>

          {/* EMI Calculator */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">EMI Calculator</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Down Payment</label>
                <input
                  type="number"
                  placeholder="₹50,000"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Loan Tenure</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>36 Months</option>
                  <option>48 Months</option>
                  <option>60 Months</option>
                </select>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-sm text-gray-600">Estimated EMI</div>
                <div className="text-xl font-bold text-blue-600">₹12,500/month</div>
              </div>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 text-sm">
                Calculate EMI
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetails;
