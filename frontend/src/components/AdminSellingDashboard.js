import React, { useState, useEffect } from 'react';
import { Shield, Users, MessageSquare, Package, CheckCircle, XCircle, Clock, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

function AdminSellingDashboard() {
  const [dashboardStats, setDashboardStats] = useState({});
  const [pendingListings, setPendingListings] = useState([]);
  const [pendingInquiries, setPendingInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('listings');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, listingsRes, inquiriesRes] = await Promise.all([
        fetch('http://localhost:5000/api/selling/admin/dashboard-stats', {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        }),
        fetch('http://localhost:5000/api/selling/admin/pending-listings', {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        }),
        fetch('http://localhost:5000/api/selling/admin/inquiries', {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        })
      ]);

      if (statsRes.ok) {
        const stats = await statsRes.json();
        setDashboardStats(stats);
      }

      if (listingsRes.ok) {
        const listings = await listingsRes.json();
        setPendingListings(listings);
      }

      if (inquiriesRes.ok) {
        const inquiries = await inquiriesRes.json();
        setPendingInquiries(inquiries);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleListingAction = async (listingId, action, adminNotes = '') => {
    try {
      const response = await fetch(`http://localhost:5000/api/selling/admin/listings/${listingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ status: action, admin_notes: adminNotes })
      });

      if (response.ok) {
        toast.success(`Listing ${action} successfully`);
        fetchDashboardData(); // Refresh data
      } else {
        toast.error(`Failed to ${action} listing`);
      }
    } catch (error) {
      console.error(`Error ${action} listing:`, error);
      toast.error(`Failed to ${action} listing`);
    }
  };

  const handleInquiryAction = async (inquiryId, action, adminResponse = '') => {
    try {
      const response = await fetch(`http://localhost:5000/api/selling/admin/inquiries/${inquiryId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ status: action, admin_response: adminResponse })
      });

      if (response.ok) {
        toast.success(`Inquiry ${action} successfully`);
        fetchDashboardData(); // Refresh data
      } else {
        toast.error(`Failed to ${action} inquiry`);
      }
    } catch (error) {
      console.error(`Error ${action} inquiry:`, error);
      toast.error(`Failed to ${action} inquiry`);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center mb-6">
        <Shield className="h-8 w-8 text-blue-600 mr-3" />
        <h1 className="text-3xl font-bold text-gray-900">Admin Selling Dashboard</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <Clock className="h-8 w-8 text-yellow-500 mr-3" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {dashboardStats.pendingListings || 0}
              </div>
              <div className="text-sm text-gray-600">Pending Listings</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <CheckCircle className="h-8 w-8 text-green-500 mr-3" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {dashboardStats.approvedListings || 0}
              </div>
              <div className="text-sm text-gray-600">Approved Listings</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <MessageSquare className="h-8 w-8 text-blue-500 mr-3" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {dashboardStats.pendingInquiries || 0}
              </div>
              <div className="text-sm text-gray-600">Pending Inquiries</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-purple-500 mr-3" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {dashboardStats.totalUsers || 0}
              </div>
              <div className="text-sm text-gray-600">Total Users</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('listings')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'listings'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Package className="h-5 w-5 inline mr-2" />
              Pending Listings ({pendingListings.length})
            </button>
            <button
              onClick={() => setActiveTab('inquiries')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'inquiries'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <MessageSquare className="h-5 w-5 inline mr-2" />
              Inquiries ({pendingInquiries.length})
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'listings' && (
            <div className="space-y-6">
              {pendingListings.length === 0 ? (
                <div className="text-center py-8">
                  <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Pending Listings</h3>
                  <p className="text-gray-500">All listings have been reviewed!</p>
                </div>
              ) : (
                pendingListings.map((listing) => (
                  <div key={listing.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 mr-4">
                            {listing.bike_name}
                          </h3>
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                            Pending Review
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <span className="text-sm text-gray-600">Brand:</span>
                            <div className="font-medium">{listing.brand}</div>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">Year:</span>
                            <div className="font-medium">{listing.model_year}</div>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">Price:</span>
                            <div className="font-medium">₹{listing.asking_price.toLocaleString()}</div>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">Mileage:</span>
                            <div className="font-medium">{listing.mileage_km.toLocaleString()} km</div>
                          </div>
                        </div>

                        <div className="mb-4">
                          <span className="text-sm text-gray-600">Seller:</span>
                          <div className="font-medium">{listing.seller_name} ({listing.seller_email})</div>
                        </div>

                        {listing.description && (
                          <div className="mb-4">
                            <span className="text-sm text-gray-600">Description:</span>
                            <div className="text-gray-900">{listing.description}</div>
                          </div>
                        )}

                        <div className="text-sm text-gray-500">
                          Listed on {new Date(listing.created_at).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="flex flex-col space-y-2 ml-6">
                        <button
                          onClick={() => handleListingAction(listing.id, 'approved')}
                          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center"
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Approve
                        </button>
                        <button
                          onClick={() => {
                            const notes = prompt('Enter rejection reason:');
                            if (notes) {
                              handleListingAction(listing.id, 'rejected', notes);
                            }
                          }}
                          className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 flex items-center"
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              {pendingInquiries.length === 0 ? (
                <div className="text-center py-8">
                  <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Pending Inquiries</h3>
                  <p className="text-gray-500">All inquiries have been handled!</p>
                </div>
              ) : (
                pendingInquiries.map((inquiry) => (
                  <div key={inquiry.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 mr-4">
                            Inquiry for {inquiry.bike_name}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            inquiry.status === 'pending' 
                              ? 'bg-yellow-100 text-yellow-800'
                              : inquiry.status === 'contacted'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {inquiry.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <span className="text-sm text-gray-600">Buyer:</span>
                            <div className="font-medium">{inquiry.buyer_name}</div>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">Email:</span>
                            <div className="font-medium">{inquiry.buyer_email}</div>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">Phone:</span>
                            <div className="font-medium">{inquiry.buyer_phone}</div>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">Bike Price:</span>
                            <div className="font-medium">₹{inquiry.asking_price.toLocaleString()}</div>
                          </div>
                        </div>

                        {inquiry.message && (
                          <div className="mb-4">
                            <span className="text-sm text-gray-600">Message:</span>
                            <div className="text-gray-900 bg-gray-50 p-3 rounded-md">
                              {inquiry.message}
                            </div>
                          </div>
                        )}

                        <div className="text-sm text-gray-500">
                          Inquiry received on {new Date(inquiry.created_at).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="flex flex-col space-y-2 ml-6">
                        {inquiry.status === 'pending' && (
                          <>
                            <button
                              onClick={() => {
                                const response = prompt('Enter your response to the buyer:');
                                if (response) {
                                  handleInquiryAction(inquiry.id, 'contacted', response);
                                }
                              }}
                              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center"
                            >
                              <MessageSquare className="h-4 w-4 mr-2" />
                              Contact Buyer
                            </button>
                            <button
                              onClick={() => handleInquiryAction(inquiry.id, 'closed')}
                              className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 flex items-center"
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Close
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminSellingDashboard;
