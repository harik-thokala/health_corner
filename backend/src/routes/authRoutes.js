// 📚 CONCEPT: Routing
// Routes are like restaurant menu - each endpoint is a different dish/service

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const { check } = require('express-validator');

// Validation middleware
const validateRegister = [
    check('email').isEmail().normalizeEmail(),
    check('password').isLength({ min: 6 }),
    check('role').isIn(['patient', 'doctor', 'admin']),
    check('full_name').not().isEmpty().trim().escape()
];

const validateLogin = [
    check('email').isEmail().normalizeEmail(),
    check('password').not().isEmpty()
];

// Public routes
router.post('/register', validateRegister, authController.register);
router.post('/login', validateLogin, authController.login);

// Protected routes
router.get('/profile', 
    authMiddleware.verifyToken, 
    authController.getProfile
);

router.put('/profile',
    authMiddleware.verifyToken,
    authController.updateProfile
);

// Test protected route
router.get('/test',
    authMiddleware.verifyToken,
    (req, res) => {
        res.json({
            success: true,
            message: 'Protected route accessed successfully',
            user: req.user
        });
    }
);

module.exports = router;