const express = require('express');
const router = express.Router();
const {
  createCheque,
  getAllCheques,
  updateCheque
} = require('../controllers/chequeController');

const authMiddleware = require('../middleware/authMiddleware'); // ✅ Middleware to extract req.user from token

// ✅ All routes now protected and tied to logged-in user
router.post('/', authMiddleware, createCheque);        // Create cheque for user
router.get('/', authMiddleware, getAllCheques);        // Fetch user's cheques
router.put('/:id', authMiddleware, updateCheque);      // Update user's cheque by ID

module.exports = router;
