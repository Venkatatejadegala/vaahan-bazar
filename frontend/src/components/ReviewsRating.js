import React, { useState, useEffect } from 'react';
import { 
  Star, 
  ThumbsUp, 
  ThumbsDown, 
  Filter, 
  SortAsc,
  User,
  Calendar,
  Shield,
  CheckCircle,
  MessageCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const ReviewsRating = ({ bikeId, listingId, vehicleName }) => {
  const { isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [pagination, setPagination] = useState({ page: 1, total: 0, pages: 0 });
  const [userVotes, setUserVotes] = useState({});
  
  const [reviewForm, setReviewForm] = useState({
    rating: 0,
    title: '',
    comment: '',
    pros: '',
    cons: ''
  });

  useEffect(() => {
    if (bikeId || listingId) {
      fetchReviews();
      fetchRatingSummary();
    }
  }, [bikeId, listingId, sortBy, pagination.page]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const endpoint = bikeId 
        ? `http://localhost:5000/api/reviews/bike/${bikeId}`
        : `http://localhost:5000/api/reviews/listing/${listingId}`;
      
      const response = await fetch(`${endpoint}?page=${pagination.page}&limit=5&sort=${sortBy}`);
      
      if (response.ok) {
        const data = await response.json();
        setReviews(data.reviews);
        setPagination(data.pagination);
      } else {
        throw new Error('Failed to fetch reviews');
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast.error('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const fetchRatingSummary = async () => {
    try {
      const endpoint = bikeId 
        ? `http://localhost:5000/api/reviews/bike/${bikeId}`
        : `http://localhost:5000/api/reviews/listing/${listingId}`;
      
      const response = await fetch(endpoint);
      
      if (response.ok) {
        const data = await response.json();
        setSummary(data.summary);
      }
    } catch (error) {
      console.error('Error fetching rating summary:', error);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      toast.error('Please login to submit a review');
      return;
    }

    if (reviewForm.rating === 0) {
      toast.error('Please select a rating');
      return;
    }

    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          bike_id: bikeId || null,
          listing_id: listingId || null,
          rating: reviewForm.rating,
          title: reviewForm.title,
          comment: reviewForm.comment
        })
      });

      if (response.ok) {
        toast.success('Review submitted successfully!');
        setShowWriteReview(false);
        setReviewForm({ rating: 0, title: '', comment: '', pros: '', cons: '' });
        fetchReviews();
        fetchRatingSummary();
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit review');
      }
    } catch (error) {
      console.error('Error submitting review:', error);
      toast.error(error.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVote = async (reviewId, isHelpful) => {
    if (!isAuthenticated) {
      toast.error('Please login to vote');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/reviews/${reviewId}/vote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ is_helpful: isHelpful })
      });

      if (response.ok) {
        const data = await response.json();
        setReviews(prevReviews => 
          prevReviews.map(review => 
            review.id === reviewId 
              ? { ...review, helpful_count: data.helpful_count }
              : review
          )
        );
        setUserVotes(prev => ({ ...prev, [reviewId]: isHelpful }));
        toast.success('Vote recorded!');
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to vote');
      }
    } catch (error) {
      console.error('Error voting:', error);
      toast.error(error.message || 'Failed to vote');
    }
  };

  const renderStars = (rating, interactive = false) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${
              star <= rating
                ? 'text-yellow-400 fill-current'
                : 'text-gray-300'
            } ${interactive ? 'cursor-pointer hover:text-yellow-400 transition-colors' : ''}`}
            onClick={() => interactive && setReviewForm({ ...reviewForm, rating: star })}
          />
        ))}
      </div>
    );
  };

  const filteredReviews = reviews.filter(review => {
    switch (activeFilter) {
      case 'verified':
        return review.verified_purchase;
      case '5-star':
        return review.rating === 5;
      case '4-star':
        return review.rating === 4;
      case '3-star':
        return review.rating === 3;
      default:
        return true;
    }
  });

  const renderRatingBreakdown = () => {
    if (!summary) return null;

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-900 mb-2">
            {summary.average_rating}
          </div>
          <div className="flex justify-center mb-2">
            {renderStars(Math.round(summary.average_rating))}
          </div>
          <div className="text-sm text-gray-600">
            Based on {summary.total_reviews} reviews
          </div>
        </div>

        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = summary[`rating_${rating}`] || 0;
            const percentage = summary.total_reviews > 0 ? (count / summary.total_reviews) * 100 : 0;
            
            return (
              <div key={rating} className="flex items-center space-x-3">
                <span className="text-sm w-8">{rating}</span>
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-8">{count}</span>
              </div>
            );
          })}
        </div>

        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-sm">Verified Purchases</span>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-blue-600" />
            <span className="text-sm">Secure Reviews</span>
          </div>
          <div className="flex items-center space-x-2">
            <MessageCircle className="h-5 w-5 text-red-600" />
            <span className="text-sm">Helpful Reviews</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            Customer Reviews for {vehicleName}
          </h2>
          {isAuthenticated ? (
            <button
              onClick={() => setShowWriteReview(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Write Review</span>
            </button>
          ) : (
            <button
              onClick={() => toast.error('Please login to write a review')}
              className="bg-gray-400 text-white px-4 py-2 rounded-lg cursor-not-allowed flex items-center space-x-2"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Login to Review</span>
            </button>
          )}
        </div>

        {/* Rating Summary */}
        {renderRatingBreakdown()}

        {/* Filters and Sort */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Reviews' },
              { id: 'verified', label: 'Verified Only' },
              { id: '5-star', label: '5 Stars' },
              { id: '4-star', label: '4 Stars' },
              { id: '3-star', label: '3 Stars' }
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  activeFilter === filter.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <SortAsc className="h-4 w-4 text-gray-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Rating</option>
              <option value="lowest">Lowest Rating</option>
              <option value="most_helpful">Most Helpful</option>
            </select>
          </div>
        </div>

        {/* Reviews List */}
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>No reviews yet. Be the first to review this bike!</p>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {filteredReviews.map((review) => (
                <div key={review.id} className="border border-gray-200 rounded-lg p-6">
                  {/* Review Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold">{review.reviewer_name}</span>
                          {review.verified_purchase && (
                            <Shield className="h-4 w-4 text-green-600" />
                          )}
                        </div>
                        <div className="text-sm text-gray-600">
                          {new Date(review.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex">
                        {renderStars(review.rating)}
                      </div>
                    </div>
                  </div>

                  {/* Review Content */}
                  <div className="mb-4">
                    <h3 className="font-semibold text-lg mb-2">{review.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                  </div>

                  {/* Review Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => handleVote(review.id, true)}
                        className={`flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors ${
                          userVotes[review.id] === true ? 'text-blue-600' : ''
                        }`}
                      >
                        <ThumbsUp className="h-4 w-4" />
                        <span className="text-sm">Helpful ({review.helpful_count})</span>
                      </button>
                      <button
                        onClick={() => handleVote(review.id, false)}
                        className={`flex items-center space-x-1 text-gray-600 hover:text-red-600 transition-colors ${
                          userVotes[review.id] === false ? 'text-red-600' : ''
                        }`}
                      >
                        <ThumbsDown className="h-4 w-4" />
                        <span className="text-sm">Not Helpful</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex justify-center items-center space-x-2 mt-6">
                <button
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                  disabled={pagination.page === 1}
                  className="px-3 py-1 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Previous
                </button>
                <span className="px-3 py-1">
                  Page {pagination.page} of {pagination.pages}
                </span>
                <button
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                  disabled={pagination.page === pagination.pages}
                  className="px-3 py-1 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Write Review Modal */}
      {showWriteReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold">Write a Review</h3>
                <button
                  onClick={() => setShowWriteReview(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmitReview} className="space-y-6">
                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rating *
                  </label>
                  <div className="flex space-x-1">
                    {renderStars(reviewForm.rating, true)}
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Review Title *
                  </label>
                  <input
                    type="text"
                    value={reviewForm.title}
                    onChange={(e) => setReviewForm({...reviewForm, title: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Summarize your experience"
                    required
                    maxLength={200}
                  />
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Review *
                  </label>
                  <textarea
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Share your experience with this vehicle..."
                    required
                    maxLength={1000}
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    {reviewForm.comment.length}/1000 characters
                  </div>
                </div>

                {/* Submit */}
                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowWriteReview(false)}
                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    disabled={submitting}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={reviewForm.rating === 0 || !reviewForm.title || !reviewForm.comment || submitting}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center space-x-2"
                  >
                    {submitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      'Submit Review'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewsRating;