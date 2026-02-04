import express from 'express';
import { body, validationResult } from 'express-validator';
import db from '../config/database.js';
import { authenticateToken, requireWriter } from '../middleware/auth.js';

const router = express.Router();

// Get all published posts (public)
router.get('/', (req, res) => {
    const { category, search } = req.query;
    let query = `
    SELECT posts.*, users.username as author_name 
    FROM posts 
    JOIN users ON posts.author_id = users.id 
    WHERE posts.status = 'published'
  `;
    const params = [];

    if (category) {
        query += ' AND posts.category = ?';
        params.push(category);
    }

    if (search) {
        query += ' AND (posts.title LIKE ? OR posts.content LIKE ?)';
        params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY posts.created_at DESC';

    db.all(query, params, (err, posts) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        res.json({ posts });
    });
});

// Get single post by ID (public)
router.get('/:id', (req, res) => {
    const { id } = req.params;

    db.get(
        `SELECT posts.*, users.username as author_name, users.id as author_id
     FROM posts 
     JOIN users ON posts.author_id = users.id 
     WHERE posts.id = ?`,
        [id],
        (err, post) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }
            if (!post) {
                return res.status(404).json({ error: 'Post not found' });
            }
            res.json({ post });
        }
    );
});

// Get current user's posts (writers only)
router.get('/user/my-posts', authenticateToken, requireWriter, (req, res) => {
    db.all(
        'SELECT * FROM posts WHERE author_id = ? ORDER BY created_at DESC',
        [req.user.id],
        (err, posts) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }
            res.json({ posts });
        }
    );
});

// Create new post (writers only)
router.post('/',
    authenticateToken,
    requireWriter,
    [
        body('title').trim().isLength({ min: 1 }).withMessage('Title is required'),
        body('content').trim().isLength({ min: 1 }).withMessage('Content is required'),
        body('category').optional().trim(),
        body('status').isIn(['draft', 'published']).withMessage('Status must be draft or published')
    ],
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { title, content, category, status } = req.body;

        db.run(
            'INSERT INTO posts (title, content, author_id, category, status) VALUES (?, ?, ?, ?, ?)',
            [title, content, req.user.id, category || null, status],
            function (err) {
                if (err) {
                    return res.status(500).json({ error: 'Failed to create post' });
                }

                res.status(201).json({
                    message: 'Post created successfully',
                    post: { id: this.lastID, title, content, category, status, author_id: req.user.id }
                });
            }
        );
    }
);

// Update post (author only)
router.put('/:id',
    authenticateToken,
    requireWriter,
    [
        body('title').trim().isLength({ min: 1 }).withMessage('Title is required'),
        body('content').trim().isLength({ min: 1 }).withMessage('Content is required'),
        body('category').optional().trim(),
        body('status').isIn(['draft', 'published']).withMessage('Status must be draft or published')
    ],
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { id } = req.params;
        const { title, content, category, status } = req.body;

        // Check if post exists and belongs to user
        db.get('SELECT * FROM posts WHERE id = ?', [id], (err, post) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }
            if (!post) {
                return res.status(404).json({ error: 'Post not found' });
            }
            if (post.author_id !== req.user.id) {
                return res.status(403).json({ error: 'You can only edit your own posts' });
            }

            // Update post
            db.run(
                'UPDATE posts SET title = ?, content = ?, category = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
                [title, content, category || null, status, id],
                (err) => {
                    if (err) {
                        return res.status(500).json({ error: 'Failed to update post' });
                    }
                    res.json({ message: 'Post updated successfully', post: { id, title, content, category, status } });
                }
            );
        });
    }
);

// Delete post (author only)
router.delete('/:id', authenticateToken, requireWriter, (req, res) => {
    const { id } = req.params;

    // Check if post exists and belongs to user
    db.get('SELECT * FROM posts WHERE id = ?', [id], (err, post) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        if (!post) {
            return res.status(404).json({ error: 'Post not found' });
        }
        if (post.author_id !== req.user.id) {
            return res.status(403).json({ error: 'You can only delete your own posts' });
        }

        // Delete post
        db.run('DELETE FROM posts WHERE id = ?', [id], (err) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to delete post' });
            }
            res.json({ message: 'Post deleted successfully' });
        });
    });
});

export default router;
