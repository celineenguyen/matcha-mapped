const express = require('express');
const router = express.Router();
const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '../db/matcha.sqlite'));

// GET all cafes (with optional filters)
router.get('/', (req, res) => {
  const { region, oat_milk, wifi, matcha_grade, seating } = req.query;

  let query = 'SELECT * FROM cafes WHERE 1=1';
  const params = [];

  if (region) {
    query += ' AND region = ?';
    params.push(region);
  }
  if (oat_milk === 'true') {
    query += ' AND oat_milk = 1';
  }
  if (wifi === 'true') {
    query += ' AND wifi = 1';
  }
  if (seating === 'true') {
    query += ' AND seating = 1';
  }
  if (matcha_grade) {
    query += ' AND matcha_grade = ?';
    params.push(matcha_grade);
  }

  const cafes = db.prepare(query).all(...params);
  res.json(cafes);
});

// GET single cafe by ID
router.get('/:id', (req, res) => {
  const cafe = db.prepare('SELECT * FROM cafes WHERE id = ?').get(req.params.id);
  if (!cafe) return res.status(404).json({ error: 'Cafe not found' });
  res.json(cafe);
});

// POST save a cafe (pinning feature)
router.post('/:id/save', (req, res) => {
  const { session_id } = req.body;
  const cafe_id = req.params.id;

  // Check if already saved
  const existing = db.prepare(
    'SELECT * FROM saved_cafes WHERE cafe_id = ? AND session_id = ?'
  ).get(cafe_id, session_id);

  if (existing) {
    // Unsave it
    db.prepare('DELETE FROM saved_cafes WHERE cafe_id = ? AND session_id = ?')
      .run(cafe_id, session_id);
    return res.json({ saved: false });
  }

  // Save it
  db.prepare('INSERT INTO saved_cafes (cafe_id, session_id) VALUES (?, ?)')
    .run(cafe_id, session_id);
  res.json({ saved: true });
});

router.post('/:id/notes', (req, res) => {
  const { session_id, notes } = req.body;
  db.prepare(`
    UPDATE saved_cafes SET user_notes = ? 
    WHERE cafe_id = ? AND session_id = ?
  `).run(notes, req.params.id, session_id);
  res.json({ success: true });
});

router.get('/saved/:session_id', (req, res) => {
  const cafes = db.prepare(`
    SELECT cafes.*, saved_cafes.user_notes, saved_cafes.saved_at 
    FROM cafes
    INNER JOIN saved_cafes ON cafes.id = saved_cafes.cafe_id
    WHERE saved_cafes.session_id = ?
  `).all(req.params.session_id);
  res.json(cafes);
});

module.exports = router;