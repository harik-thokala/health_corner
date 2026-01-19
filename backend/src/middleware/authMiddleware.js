// 📚 CONCEPT: Middleware
// Middleware are like security checkpoints or quality control stations
// They run between request and response

const jwt = require('jsonwebtoken');

const authMiddleware = {
    // Verify token middleware
    verifyToken: (req, res, next) => {
        const authHeader = req.header('Authorization');
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ 
                error: 'Access denied. No token provided.' 
            });
        }
        
        const token = authHeader.replace('Bearer ', '');
        
        try {
            const verified = jwt.verify(token, process.env.JWT_SECRET);
            req.user = verified; // Add user info to request object
            next(); // Pass control to next middleware/controller
        } catch (error) {
            if (error.name === 'TokenExpiredError') {
                return res.status(401).json({ error: 'Token has expired' });
            }
            return res.status(400).json({ error: 'Invalid token' });
        }
    },
    
    // Check role middleware
    checkRole: (...roles) => {
        return (req, res, next) => {
            if (!req.user || !roles.includes(req.user.role)) {
                return res.status(403).json({ 
                    error: 'Access denied. Insufficient permissions.' 
                });
            }
            next();
        };
    }
};

module.exports = authMiddleware;