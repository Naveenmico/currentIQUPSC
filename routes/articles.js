const express = require('express');
const router = express.Router();
const db = require('../database/connection');

// GET /api/articles - Fetch & Filter Mapped Articles
router.get('/', (req, res) => {
    const { subject, timeframe, sort, search } = req.query;
    
    let query = 'SELECT * FROM articles WHERE 1=1';
    const params = [];

    // Filter by bookmarks
    if (subject === 'bookmarks') {
        query += ' AND id IN (SELECT article_id FROM bookmarks)';
    } else if (subject && subject !== 'all') {
        query += ' AND subject = ?';
        params.push(subject);
    }

    // Filter by Timeframe (Skip if searching specific priority levels or bookmarks)
    const isPriorityQuery = search && search.startsWith('priority:');
    if (timeframe && timeframe !== 'all' && subject !== 'bookmarks' && !isPriorityQuery) {
        query += ' AND timeframe = ?';
        params.push(timeframe);
    }

    // Filter by search terms / priority
    if (search) {
        if (search.startsWith('priority:')) {
            const prio = search.replace('priority:', '');
            query += ' AND priority = ?';
            params.push(prio);
        } else {
            query += ' AND (title LIKE ? OR source LIKE ? OR relevanceReason LIKE ?)';
            const wildcard = `%${search}%`;
            params.push(wildcard, wildcard, wildcard);
        }
    }

    // Add Sorting
    if (sort === 'newest') {
        query += ' ORDER BY timestamp DESC';
    } else if (sort === 'importance') {
        query += ' ORDER BY relevanceScore DESC';
    }

    db.all(query, params, (err, rows) => {
        if (err) {
            console.error('[API ERROR] GET /api/articles failed:', err.message);
            return res.status(500).json({ error: err.message });
        }

        // Parse stringified JSON fields back to frontend readable objects
        const parsedRows = rows.map(row => ({
            ...row,
            summary: JSON.parse(row.summary),
            staticLink: JSON.parse(row.staticLink),
            pyq: JSON.parse(row.pyq),
            prelims: JSON.parse(row.prelims),
            mains: JSON.parse(row.mains)
        }));

        res.json(parsedRows);
    });
});

// POST /api/articles - Scraping/Gemini API uploads
router.post('/', (req, res) => {
    const art = req.body;
    
    if (!art.id || !art.title || !art.source) {
        return res.status(400).json({ error: 'Missing critical article parameters.' });
    }

    const query = `
        INSERT OR REPLACE INTO articles (
            id, title, source, pibUrl, date, subject, readTime, 
            relevanceScore, priority, relevanceReason, summary, 
            staticLink, pyq, prelims, mains, timeframe, timestamp
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(query, [
        art.id,
        art.title,
        art.source,
        art.pibUrl || '',
        art.date || 'Today',
        art.subject || 'economy',
        art.readTime || '60 Seconds',
        art.relevanceScore || 5.0,
        art.priority || 'low',
        art.relevanceReason || '',
        JSON.stringify(art.summary || {}),
        JSON.stringify(art.staticLink || {}),
        JSON.stringify(art.pyq || {}),
        JSON.stringify(art.prelims || {}),
        JSON.stringify(art.mains || {}),
        art.timeframe || 'daily',
        art.timestamp || Math.floor(Date.now() / 1000)
    ], function(err) {
        if (err) {
            console.error('[API ERROR] POST /api/articles failed:', err.message);
            return res.status(500).json({ error: err.message });
        }
        console.log(`[API SCRAPE] Mapped article inserted successfully. ID: ${art.id}`);
        res.json({ success: true, insertedId: art.id });
    });
});

module.exports = router;
