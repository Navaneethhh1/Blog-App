import express from 'express';
import db from '../config/database.js';

const router = express.Router();

// Get all categories
router.get('/', (req, res) => {
    db.all('SELECT * FROM categories ORDER BY name ASC', [], (err, categories) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        res.json({ categories });
    });
});

export default router;
