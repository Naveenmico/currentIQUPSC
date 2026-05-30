const express = require('express');
const router = express.Router();
const db = require('../database/connection');

// GET /api/solved-quizzes - Fetch solved MCQs statuses
router.get('/', (req, res) => {
    db.all('SELECT * FROM solved_quizzes', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });

        const solvedMap = {};
        rows.forEach(r => {
            solvedMap[r.article_id] = {
                chosen: r.chosen,
                correct: r.is_correct === 1
            };
        });
        res.json(solvedMap);
    });
});

// POST /api/solved-quizzes - Save completed MCQ score
router.post('/', (req, res) => {
    const { articleId, chosen, isCorrect } = req.body;
    if (!articleId || !chosen) return res.status(400).json({ error: 'Missing parameters.' });

    db.run(
        'INSERT OR REPLACE INTO solved_quizzes (article_id, chosen, is_correct) VALUES (?, ?, ?)',
        [articleId, chosen, isCorrect ? 1 : 0],
        (err) => {
            if (err) return res.status(500).json({ error: err.message });
            console.log(`[API QUIZ] Solved quiz saved. Article: ${articleId}, Chosen: ${chosen}, Correct: ${isCorrect}`);
            res.json({ success: true });
        }
    );
});

module.exports = router;
