const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

// All patient routes require authentication and patient role
router.use(authMiddleware.verifyToken);
router.use(authMiddleware.checkRole('patient'));

// Patient dashboard
router.get('/dashboard', (req, res) => {
    res.json({
        success: true,
        message: 'Patient dashboard',
        data: {
            patientId: req.user.id,
            appointments: [],
            medicalRecords: [],
            prescriptions: []
        }
    });
});

// Patient appointments
router.get('/appointments', (req, res) => {
    res.json({
        success: true,
        appointments: [
            {
                id: 1,
                doctor: 'Dr. Sarah Johnson',
                date: '2024-01-15',
                time: '10:00 AM',
                status: 'confirmed'
            }
        ]
    });
});

module.exports = router;