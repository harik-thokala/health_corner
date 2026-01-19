const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

// All admin routes require authentication and admin role
router.use(authMiddleware.verifyToken);
router.use(authMiddleware.checkRole('admin'));

// Admin dashboard
router.get('/dashboard', (req, res) => {
    res.json({
        success: true,
        message: 'Admin dashboard',
        data: {
            stats: {
                totalPatients: 0,
                totalDoctors: 0,
                totalAppointments: 0
            }
        }
    });
});

module.exports = router;