// 📚 CONCEPT: Controllers
// Controllers are like chefs who process orders (requests) and prepare responses

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { validationResult } = require('express-validator');

const authController = {
    // Register new user
    async register(req, res) {
        try {
            // Validate request
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { email, password, role, full_name, phone } = req.body;
            
            // Check if user exists
            const existingUser = await User.findByEmail(email);
            if (existingUser) {
                return res.status(400).json({ error: 'User already exists' });
            }
            
            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);
            
            // Create user
            const userId = await User.create({
                email,
                password: hashedPassword,
                role,
                full_name,
                phone
            });
            
            // Generate token
            const token = jwt.sign(
                { 
                    id: userId, 
                    email, 
                    role,
                    name: full_name 
                },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN }
            );
            
            res.status(201).json({ 
                success: true,
                message: 'User registered successfully',
                token,
                user: {
                    id: userId,
                    email,
                    role,
                    full_name,
                    phone
                }
            });
        } catch (error) {
            console.error('Registration error:', error);
            res.status(500).json({ 
                error: 'Registration failed',
                message: error.message 
            });
        }
    },
    
    // Login user
    async login(req, res) {
        try {
            const { email, password } = req.body;
            
            // Find user
            const user = await User.findByEmail(email);
            if (!user) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }
            
            // Check password
            const validPassword = await bcrypt.compare(password, user.password);
            if (!validPassword) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }
            
            // Generate token (like a restaurant VIP pass)
            const token = jwt.sign(
                { 
                    id: user.id, 
                    email: user.email, 
                    role: user.role,
                    name: user.full_name 
                },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN }
            );
            
            // Remove password from user object
            const { password: _, ...userWithoutPassword } = user;
            
            res.json({
                success: true,
                message: 'Login successful',
                token,
                user: userWithoutPassword
            });
        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({ 
                error: 'Login failed',
                message: error.message 
            });
        }
    },

    // Get current user profile
    async getProfile(req, res) {
        try {
            const user = await User.findById(req.user.id);
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }
            
            res.json({
                success: true,
                user
            });
        } catch (error) {
            console.error('Get profile error:', error);
            res.status(500).json({ 
                error: 'Failed to get profile',
                message: error.message 
            });
        }
    },

    // Update user profile
    async updateProfile(req, res) {
        try {
            const { full_name, phone } = req.body;
            const userId = req.user.id;
            
            const updated = await User.update(userId, { full_name, phone });
            
            if (updated) {
                const user = await User.findById(userId);
                res.json({
                    success: true,
                    message: 'Profile updated successfully',
                    user
                });
            } else {
                res.status(400).json({ error: 'Failed to update profile' });
            }
        } catch (error) {
            console.error('Update profile error:', error);
            res.status(500).json({ 
                error: 'Failed to update profile',
                message: error.message 
            });
        }
    }
};

module.exports = authController;