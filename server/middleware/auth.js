import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

// Middleware to verify JWT token
export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

// Middleware to check if user has writer role
export const requireWriter = (req, res, next) => {
    if (req.user.role !== 'writer') {
        return res.status(403).json({ error: 'Writer access required' });
    }
    next();
};

// Middleware to check if user has reader role (or any authenticated user)
export const requireReader = (req, res, next) => {
    if (!req.user) {
        return res.status(403).json({ error: 'Authentication required' });
    }
    next();
};
