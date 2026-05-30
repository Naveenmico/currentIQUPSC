const express = require('express');
const path = require('path');
const cors = require('cors');

// Import database connection to trigger initializations and seeding
require('./database/connection');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

// Serve static assets directly from the public/ folder (industry-standard protected assets folder)
app.use(express.static(path.join(__dirname, 'public')));

// Mount API Routers
app.use('/api/articles', require('./routes/articles'));
app.use('/api/bookmarks', require('./routes/bookmarks'));
app.use('/api/solved-quizzes', require('./routes/quizzes'));
app.use('/api/test', require('./routes/test'));

// Launch server listener
app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`🚀 [FULL-STACK READY] CurrentIQ UPSC running live!`);
    console.log(`🔗 Server Address: http://localhost:${PORT}`);
    console.log(`==================================================`);
});
