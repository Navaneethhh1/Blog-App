import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import db from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Register new user
router.post('/register',
    [
        body('username').trim().isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
        body('email').isEmail().withMessage('Invalid email address'),
        body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
        body('role').isIn(['writer', 'reader']).withMessage('Role must be either writer or reader')
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { username, email, password, role } = req.body;

        try {
            // Check if user already exists
            db.get('SELECT * FROM users WHERE email = ? OR username = ?', [email, username], async (err, user) => {
                if (err) {
                    return res.status(500).json({ error: 'Database error' });
                }
                if (user) {
                    return res.status(400).json({ error: 'User already exists with this email or username' });
                }

                // Hash password
                const hashedPassword = await bcrypt.hash(password, 10);

                // Insert new user
                db.run(
                    'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
                    [username, email, hashedPassword, role],
                    function (err) {
                        if (err) {
                            return res.status(500).json({ error: 'Failed to create user' });
                        }

                        // Generate JWT token
                        const token = jwt.sign(
                            { id: this.lastID, username, email, role },
                            process.env.JWT_SECRET,
                            { expiresIn: '7d' }
                        );

                        res.status(201).json({
                            message: 'User registered successfully',
                            token,
                            user: { id: this.lastID, username, email, role }
                        });
                    }
                );
            });
        } catch (error) {
            res.status(500).json({ error: 'Server error' });
        }
    }
);

// Login user
router.post('/login',
    [
        body('email').isEmail().withMessage('Invalid email address'),
        body('password').notEmpty().withMessage('Password is required')
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;

        try {
            db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
                if (err) {
                    return res.status(500).json({ error: 'Database error' });
                }
                if (!user) {
                    return res.status(401).json({ error: 'Invalid credentials' });
                }

                // Check password
                const isValidPassword = await bcrypt.compare(password, user.password);
                if (!isValidPassword) {
                    return res.status(401).json({ error: 'Invalid credentials' });
                }

                // Generate JWT token
                const token = jwt.sign(
                    { id: user.id, username: user.username, email: user.email, role: user.role },
                    process.env.JWT_SECRET,
                    { expiresIn: '7d' }
                );

                res.json({
                    message: 'Login successful',
                    token,
                    user: { id: user.id, username: user.username, email: user.email, role: user.role }
                });
            });
        } catch (error) {
            res.status(500).json({ error: 'Server error' });
        }
    }
);

// Get current user info
router.get('/me', authenticateToken, (req, res) => {
    db.get('SELECT id, username, email, role, created_at FROM users WHERE id = ?', [req.user.id], (err, user) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ user });
    });
});

export default router;
