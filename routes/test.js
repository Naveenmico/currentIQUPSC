const express = require('express');
const router = express.Router();
const db = require('../database/connection');

// POST /api/test/reset - Clean database state for E2E tests
router.post('/reset', (req, res) => {
    db.serialize(() => {
        db.run('DELETE FROM bookmarks');
        db.run('DELETE FROM solved_quizzes');
        db.run("DELETE FROM articles WHERE id NOT IN ('art-1', 'art-2', 'art-3', 'art-4', 'art-5')", (err) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            console.log('[API TEST] Database successfully reset to initial clean seed state.');
            res.json({ success: true });
        });
    });
});

module.exports = router;
