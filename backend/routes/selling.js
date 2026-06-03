const express = require('express');
const { body, validationResult } = require('express-validator');
const pool = require('../dbConfig');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// User bike listing routes

// Get all user listings (public)
router.get('/listings', async (req, res) => {
  try {
    const [listings] = await pool.promise().query(`
      SELECT ubl.*, u.username as seller_name 
      FROM user_bike_listings ubl 
      JOIN users u ON ubl.user_id = u.id 
      WHERE ubl.status = 'approved' 
      ORDER BY ubl.created_at DESC
    `);
    
    res.json(listings);
  } catch (error) {
    console.error('Error fetching listings:', error);
    res.status(500).json({ error: 'Failed to fetch listings' });
  }
});

// Get user's own listings
router.get('/my-listings', authenticateToken, async (req, res) => {
  try {
    const [listings] = await pool.promise().query(
      'SELECT * FROM user_bike_listings WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    
    res.json(listings);
  } catch (error) {
    console.error('Error fetching user listings:', error);
    res.status(500).json({ error: 'Failed to fetch your listings' });
  }
});

// Create new bike listing
router.post('/listings', authenticateToken, [
  body('bike_name').notEmpty().withMessage('Bike name is required'),
  body('brand').notEmpty().withMessage('Brand is required'),
  body('model_year').isInt({ min: 1990, max: 2025 }).withMessage('Valid model year required'),
  body('asking_price').isInt({ min: 1000 }).withMessage('Valid asking price required'),
  body('mileage_km').isInt({ min: 0 }).withMessage('Valid mileage required'),
  body('fuel_type').notEmpty().withMessage('Fuel type is required'),
  body('condition_rating').isInt({ min: 1, max: 5 }).withMessage('Condition rating must be 1-5'),
  body('contact_number').isMobilePhone().withMessage('Valid contact number required'),
  body('location').notEmpty().withMessage('Location is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      bike_name, brand, model_year, asking_price, mileage_km, fuel_type,
      condition_rating, description, images, contact_number, location
    } = req.body;

    const [result] = await pool.promise().query(
      `INSERT INTO user_bike_listings 
       (user_id, bike_name, brand, model_year, asking_price, mileage_km, fuel_type, 
        condition_rating, description, images, contact_number, location) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, bike_name, brand, model_year, asking_price, mileage_km, 
       fuel_type, condition_rating, description, JSON.stringify(images || []), 
       contact_number, location]
    );

    // Create notification for user
    await pool.promise().query(
      'INSERT INTO user_notifications (user_id, title, message, type, related_id, related_type) VALUES (?, ?, ?, ?, ?, ?)',
      [req.user.id, 'Bike Listing Created', 'Your bike listing has been submitted for admin approval.', 'info', result.insertId, 'listing']
    );

    res.status(201).json({
      success: true,
      message: 'Bike listing created successfully. Waiting for admin approval.',
      listing_id: result.insertId
    });

  } catch (error) {
    console.error('Error creating listing:', error);
    res.status(500).json({ error: 'Failed to create listing' });
  }
});

// Admin inquiry routes

// Create inquiry for a listing
router.post('/inquiries', [
  body('listing_id').isInt().withMessage('Valid listing ID required'),
  body('buyer_name').notEmpty().withMessage('Buyer name is required'),
  body('buyer_email').isEmail().withMessage('Valid email required'),
  body('buyer_phone').isMobilePhone().withMessage('Valid phone number required'),
  body('message').optional().isLength({ max: 500 }).withMessage('Message too long')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { listing_id, buyer_name, buyer_email, buyer_phone, message } = req.body;

    // Verify listing exists and is approved
    const [listings] = await pool.promise().query(
      'SELECT * FROM user_bike_listings WHERE id = ? AND status = "approved"',
      [listing_id]
    );

    if (listings.length === 0) {
      return res.status(404).json({ error: 'Listing not found or not approved' });
    }

    const [result] = await pool.promise().query(
      'INSERT INTO admin_inquiries (listing_id, buyer_name, buyer_email, buyer_phone, message) VALUES (?, ?, ?, ?, ?)',
      [listing_id, buyer_name, buyer_email, buyer_phone, message]
    );

    // Create notification for listing owner
    const listing = listings[0];
    await pool.promise().query(
      'INSERT INTO user_notifications (user_id, title, message, type, related_id, related_type) VALUES (?, ?, ?, ?, ?, ?)',
      [listing.user_id, 'New Inquiry', 'Someone is interested in your bike listing.', 'info', result.insertId, 'inquiry']
    );

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully. Admin will contact you soon.',
      inquiry_id: result.insertId
    });

  } catch (error) {
    console.error('Error creating inquiry:', error);
    res.status(500).json({ error: 'Failed to submit inquiry' });
  }
});

// Admin routes for managing listings and inquiries

// Get all pending listings (admin only)
router.get('/admin/pending-listings', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [listings] = await pool.promise().query(`
      SELECT ubl.*, u.username as seller_name, u.email as seller_email
      FROM user_bike_listings ubl 
      JOIN users u ON ubl.user_id = u.id 
      WHERE ubl.status = 'pending' 
      ORDER BY ubl.created_at DESC
    `);
    
    res.json(listings);
  } catch (error) {
    console.error('Error fetching pending listings:', error);
    res.status(500).json({ error: 'Failed to fetch pending listings' });
  }
});

// Approve/reject listing (admin only)
router.put('/admin/listings/:id', authenticateToken, requireAdmin, [
  body('status').isIn(['approved', 'rejected']).withMessage('Status must be approved or rejected'),
  body('admin_notes').optional().isLength({ max: 500 }).withMessage('Admin notes too long')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { status, admin_notes } = req.body;
    const listingId = req.params.id;

    const [result] = await pool.promise().query(
      'UPDATE user_bike_listings SET status = ?, admin_notes = ? WHERE id = ?',
      [status, admin_notes, listingId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    // Get listing details for notification
    const [listings] = await pool.promise().query(
      'SELECT user_id FROM user_bike_listings WHERE id = ?',
      [listingId]
    );

    const listing = listings[0];
    const notificationTitle = status === 'approved' ? 'Listing Approved' : 'Listing Rejected';
    const notificationMessage = status === 'approved' 
      ? 'Your bike listing has been approved and is now visible to buyers.'
      : 'Your bike listing has been rejected. Please check admin notes for details.';

    // Create notification for user
    await pool.promise().query(
      'INSERT INTO user_notifications (user_id, title, message, type, related_id, related_type) VALUES (?, ?, ?, ?, ?, ?)',
      [listing.user_id, notificationTitle, notificationMessage, status === 'approved' ? 'success' : 'warning', listingId, 'listing']
    );

    // Log admin activity
    await pool.promise().query(
      'INSERT INTO admin_activity_log (admin_id, action, target_type, target_id, details) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, `Listing ${status}`, 'listing', listingId, JSON.stringify({ status, admin_notes })]
    );

    res.json({
      success: true,
      message: `Listing ${status} successfully`
    });

  } catch (error) {
    console.error('Error updating listing:', error);
    res.status(500).json({ error: 'Failed to update listing' });
  }
});

// Get all inquiries (admin only)
router.get('/admin/inquiries', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [inquiries] = await pool.promise().query(`
      SELECT ai.*, ubl.bike_name, ubl.brand, ubl.asking_price, u.username as seller_name
      FROM admin_inquiries ai
      JOIN user_bike_listings ubl ON ai.listing_id = ubl.id
      JOIN users u ON ubl.user_id = u.id
      ORDER BY ai.created_at DESC
    `);
    
    res.json(inquiries);
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    res.status(500).json({ error: 'Failed to fetch inquiries' });
  }
});

// Update inquiry status (admin only)
router.put('/admin/inquiries/:id', authenticateToken, requireAdmin, [
  body('status').isIn(['contacted', 'closed']).withMessage('Status must be contacted or closed'),
  body('admin_response').optional().isLength({ max: 500 }).withMessage('Response too long')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { status, admin_response } = req.body;
    const inquiryId = req.params.id;

    const [result] = await pool.promise().query(
      'UPDATE admin_inquiries SET status = ?, admin_response = ? WHERE id = ?',
      [status, admin_response, inquiryId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }

    // Log admin activity
    await pool.promise().query(
      'INSERT INTO admin_activity_log (admin_id, action, target_type, target_id, details) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, `Inquiry ${status}`, 'inquiry', inquiryId, JSON.stringify({ status, admin_response })]
    );

    res.json({
      success: true,
      message: `Inquiry ${status} successfully`
    });

  } catch (error) {
    console.error('Error updating inquiry:', error);
    res.status(500).json({ error: 'Failed to update inquiry' });
  }
});

// Get notifications for user
router.get('/notifications', authenticateToken, async (req, res) => {
  try {
    const [notifications] = await pool.promise().query(
      'SELECT * FROM user_notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50',
      [req.user.id]
    );
    
    res.json(notifications);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

// Mark notification as read
router.put('/notifications/:id/read', authenticateToken, async (req, res) => {
  try {
    const [result] = await pool.promise().query(
      'UPDATE user_notifications SET is_read = TRUE WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Notification not found' });
    }

    res.json({ success: true, message: 'Notification marked as read' });
  } catch (error) {
    console.error('Error updating notification:', error);
    res.status(500).json({ error: 'Failed to update notification' });
  }
});

// Admin dashboard stats
router.get('/admin/dashboard-stats', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [pendingListings] = await pool.promise().query(
      'SELECT COUNT(*) as count FROM user_bike_listings WHERE status = "pending"'
    );
    
    const [approvedListings] = await pool.promise().query(
      'SELECT COUNT(*) as count FROM user_bike_listings WHERE status = "approved"'
    );
    
    const [pendingInquiries] = await pool.promise().query(
      'SELECT COUNT(*) as count FROM admin_inquiries WHERE status = "pending"'
    );
    
    const [totalUsers] = await pool.promise().query(
      'SELECT COUNT(*) as count FROM users WHERE role = "user"'
    );

    res.json({
      pendingListings: pendingListings[0].count,
      approvedListings: approvedListings[0].count,
      pendingInquiries: pendingInquiries[0].count,
      totalUsers: totalUsers[0].count
    });

  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

module.exports = router;
