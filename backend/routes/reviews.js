const express = require('express');
const { body, validationResult } = require('express-validator');
const pool = require('../dbConfig');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Get reviews for a specific bike
router.get('/bike/:bikeId', async (req, res) => {
  try {
    const { bikeId } = req.params;
    const { page = 1, limit = 10, sort = 'newest' } = req.query;
    const offset = (page - 1) * limit;

    let orderBy = 'created_at DESC';
    if (sort === 'oldest') orderBy = 'created_at ASC';
    else if (sort === 'highest') orderBy = 'rating DESC';
    else if (sort === 'lowest') orderBy = 'rating ASC';
    else if (sort === 'most_helpful') orderBy = 'helpful_count DESC';

    const [reviews] = await pool.promise().query(`
      SELECT 
        r.*,
        u.username as reviewer_name,
        u.email as reviewer_email
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.bike_id = ? AND r.status = 'approved'
      ORDER BY ${orderBy}
      LIMIT ? OFFSET ?
    `, [bikeId, parseInt(limit), offset]);

    // Get total count
    const [countResult] = await pool.promise().query(
      'SELECT COUNT(*) as total FROM reviews WHERE bike_id = ? AND status = "approved"',
      [bikeId]
    );

    // Get rating summary
    const [summary] = await pool.promise().query(
      'SELECT * FROM bike_ratings_summary WHERE bike_id = ?',
      [bikeId]
    );

    res.json({
      reviews,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: countResult[0].total,
        pages: Math.ceil(countResult[0].total / limit)
      },
      summary: summary[0] || null
    });

  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Get reviews for a specific listing
router.get('/listing/:listingId', async (req, res) => {
  try {
    const { listingId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const [reviews] = await pool.promise().query(`
      SELECT 
        r.*,
        u.username as reviewer_name,
        u.email as reviewer_email
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.listing_id = ? AND r.status = 'approved'
      ORDER BY r.created_at DESC
      LIMIT ? OFFSET ?
    `, [listingId, parseInt(limit), offset]);

    // Get total count
    const [countResult] = await pool.promise().query(
      'SELECT COUNT(*) as total FROM reviews WHERE listing_id = ? AND status = "approved"',
      [listingId]
    );

    // Get rating summary
    const [summary] = await pool.promise().query(
      'SELECT * FROM bike_ratings_summary WHERE listing_id = ?',
      [listingId]
    );

    res.json({
      reviews,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: countResult[0].total,
        pages: Math.ceil(countResult[0].total / limit)
      },
      summary: summary[0] || null
    });

  } catch (error) {
    console.error('Error fetching listing reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Submit a review
router.post('/', authenticateToken, [
  body('bike_id').optional().isInt().withMessage('Valid bike ID required'),
  body('listing_id').optional().isInt().withMessage('Valid listing ID required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('title').optional().isLength({ max: 200 }).withMessage('Title too long'),
  body('comment').optional().isLength({ max: 1000 }).withMessage('Comment too long')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { bike_id, listing_id, rating, title, comment } = req.body;

    // Validate that either bike_id or listing_id is provided
    if (!bike_id && !listing_id) {
      return res.status(400).json({ error: 'Either bike_id or listing_id is required' });
    }

    // Check if user already reviewed this item
    let existingReview;
    if (bike_id) {
      [existingReview] = await pool.promise().query(
        'SELECT id FROM reviews WHERE user_id = ? AND bike_id = ?',
        [req.user.id, bike_id]
      );
    } else {
      [existingReview] = await pool.promise().query(
        'SELECT id FROM reviews WHERE user_id = ? AND listing_id = ?',
        [req.user.id, listing_id]
      );
    }

    if (existingReview.length > 0) {
      return res.status(400).json({ error: 'You have already reviewed this item' });
    }

    // Insert review
    const [result] = await pool.promise().query(
      'INSERT INTO reviews (user_id, bike_id, listing_id, rating, title, comment, verified_purchase) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.user.id, bike_id, listing_id, rating, title, comment, false]
    );

    // Update rating summary
    await updateRatingSummary(bike_id, listing_id);

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      review_id: result.insertId
    });

  } catch (error) {
    console.error('Error submitting review:', error);
    res.status(500).json({ error: 'Failed to submit review' });
  }
});

// Vote on review helpfulness
router.post('/:reviewId/vote', authenticateToken, [
  body('is_helpful').isBoolean().withMessage('is_helpful must be boolean')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { reviewId } = req.params;
    const { is_helpful } = req.body;

    // Check if user already voted
    const [existingVote] = await pool.promise().query(
      'SELECT id FROM review_votes WHERE review_id = ? AND user_id = ?',
      [reviewId, req.user.id]
    );

    if (existingVote.length > 0) {
      // Update existing vote
      await pool.promise().query(
        'UPDATE review_votes SET is_helpful = ? WHERE review_id = ? AND user_id = ?',
        [is_helpful, reviewId, req.user.id]
      );
    } else {
      // Insert new vote
      await pool.promise().query(
        'INSERT INTO review_votes (review_id, user_id, is_helpful) VALUES (?, ?, ?)',
        [reviewId, req.user.id, is_helpful]
      );
    }

    // Update helpful count
    const [helpfulCount] = await pool.promise().query(
      'SELECT COUNT(*) as count FROM review_votes WHERE review_id = ? AND is_helpful = true',
      [reviewId]
    );

    await pool.promise().query(
      'UPDATE reviews SET helpful_count = ? WHERE id = ?',
      [helpfulCount[0].count, reviewId]
    );

    res.json({
      success: true,
      message: 'Vote recorded successfully',
      helpful_count: helpfulCount[0].count
    });

  } catch (error) {
    console.error('Error voting on review:', error);
    res.status(500).json({ error: 'Failed to record vote' });
  }
});

// Admin routes

// Get all pending reviews (admin only)
router.get('/admin/pending', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [reviews] = await pool.promise().query(`
      SELECT 
        r.*,
        u.username as reviewer_name,
        u.email as reviewer_email,
        b.name as bike_name,
        ubl.bike_name as listing_name
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      LEFT JOIN bikes b ON r.bike_id = b.id
      LEFT JOIN user_bike_listings ubl ON r.listing_id = ubl.id
      WHERE r.status = 'pending'
      ORDER BY r.created_at DESC
    `);

    res.json(reviews);

  } catch (error) {
    console.error('Error fetching pending reviews:', error);
    res.status(500).json({ error: 'Failed to fetch pending reviews' });
  }
});

// Approve/reject review (admin only)
router.put('/admin/:reviewId', authenticateToken, requireAdmin, [
  body('status').isIn(['approved', 'rejected']).withMessage('Status must be approved or rejected'),
  body('admin_notes').optional().isLength({ max: 500 }).withMessage('Admin notes too long')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { reviewId } = req.params;
    const { status, admin_notes } = req.body;

    const [result] = await pool.promise().query(
      'UPDATE reviews SET status = ?, admin_notes = ? WHERE id = ?',
      [status, admin_notes, reviewId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }

    // If approved, update rating summary
    if (status === 'approved') {
      const [review] = await pool.promise().query(
        'SELECT bike_id, listing_id FROM reviews WHERE id = ?',
        [reviewId]
      );
      
      if (review.length > 0) {
        await updateRatingSummary(review[0].bike_id, review[0].listing_id);
      }
    }

    res.json({
      success: true,
      message: `Review ${status} successfully`
    });

  } catch (error) {
    console.error('Error updating review:', error);
    res.status(500).json({ error: 'Failed to update review' });
  }
});

// Helper function to update rating summary
async function updateRatingSummary(bike_id, listing_id) {
  try {
    const targetId = bike_id || listing_id;
    const idField = bike_id ? 'bike_id' : 'listing_id';

    const [stats] = await pool.promise().query(`
      SELECT 
        COUNT(*) as total_reviews,
        ROUND(AVG(rating), 2) as average_rating,
        SUM(CASE WHEN rating = 5 THEN 1 ELSE 0 END) as rating_5,
        SUM(CASE WHEN rating = 4 THEN 1 ELSE 0 END) as rating_4,
        SUM(CASE WHEN rating = 3 THEN 1 ELSE 0 END) as rating_3,
        SUM(CASE WHEN rating = 2 THEN 1 ELSE 0 END) as rating_2,
        SUM(CASE WHEN rating = 1 THEN 1 ELSE 0 END) as rating_1
      FROM reviews 
      WHERE ${idField} = ? AND status = 'approved'
    `, [targetId]);

    if (stats[0].total_reviews > 0) {
      await pool.promise().query(`
        INSERT INTO bike_ratings_summary (${idField}, total_reviews, average_rating, rating_5, rating_4, rating_3, rating_2, rating_1)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          total_reviews = VALUES(total_reviews),
          average_rating = VALUES(average_rating),
          rating_5 = VALUES(rating_5),
          rating_4 = VALUES(rating_4),
          rating_3 = VALUES(rating_3),
          rating_2 = VALUES(rating_2),
          rating_1 = VALUES(rating_1)
      `, [targetId, stats[0].total_reviews, stats[0].average_rating, stats[0].rating_5, stats[0].rating_4, stats[0].rating_3, stats[0].rating_2, stats[0].rating_1]);
    }
  } catch (error) {
    console.error('Error updating rating summary:', error);
  }
}

module.exports = router;
