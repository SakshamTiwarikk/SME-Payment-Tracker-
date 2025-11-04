// backend/routes/cash.js

const express = require('express');
const router = express.Router();
const { createCash, getAllCash } = require('../controllers/cashController');
const authMiddleware = require('../middleware/authMiddleware');

// ✅ Protect routes with middleware
router.post('/', authMiddleware, createCash);   // Add new cash entry (user-specific)
router.get('/', authMiddleware, getAllCash);    // Get cash entries for logged-in user

module.exports = router;
