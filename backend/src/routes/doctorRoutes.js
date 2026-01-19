const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

// All doctor routes require authentication and doctor role
router.use(authMiddleware.verifyToken);
router.use(authMiddleware.checkRole('doctor'));

// Doctor dashboard
router.get('/dashboard', (req, res) => {
    res.json({
        success: true,
        message: 'Doctor dashboard',
        data: {
            doctorId: req.user.id,
            schedule: [],
            patients: [],
            appointments: []
        }
    });
});

module.exports = router;