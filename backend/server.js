require('dotenv').config();
const express = require('express');
const cors = require('cors');

const cafesRouter = require('./routes/cafes');
const reviewsRouter = require('./routes/reviews');

// Run DB setup on first start
require('./db/setup');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Routes
app.use('/api/cafes', cafesRouter);
app.use('/api/reviews', reviewsRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '🍵 Matcha Map API is running' });
});

app.listen(PORT, () => {
  console.log(`🍵 Backend running at http://localhost:${PORT}`);
});