const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

// All appointment routes require authentication
router.use(authMiddleware.verifyToken);

// Get all appointments for the logged-in user
router.get('/', (req, res) => {
    res.json({
        success: true,
        appointments: []
    });
});

module.exports = router;