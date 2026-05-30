const express = require('express');
const router = express.Router();
const db = require('../database/connection');

// GET /api/bookmarks - Fetch bookmarked IDs list
router.get('/', (req, res) => {
    db.all('SELECT article_id FROM bookmarks', [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        const ids = rows.map(r => r.article_id);
        res.json(ids);
    });
});

// POST /api/bookmarks/toggle - Add/Remove user bookmark
router.post('/toggle', (req, res) => {
    const { articleId } = req.body;
    if (!articleId) return res.status(400).json({ error: 'Missing articleId.' });

    db.get('SELECT 1 FROM bookmarks WHERE article_id = ?', [articleId], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });

        if (row) {
            // Delete bookmark
            db.run('DELETE FROM bookmarks WHERE article_id = ?', [articleId], (err) => {
                if (err) return res.status(500).json({ error: err.message });
                console.log(`[API BOOKMARK] Removed bookmark. ID: ${articleId}`);
                res.json({ bookmarked: false });
            });
        } else {
            // Insert bookmark
            db.run('INSERT INTO bookmarks (article_id) VALUES (?)', [articleId], (err) => {
                if (err) return res.status(500).json({ error: err.message });
                console.log(`[API BOOKMARK] Added bookmark. ID: ${articleId}`);
                res.json({ bookmarked: true });
            });
        }
    });
});

module.exports = router;
