const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'matcha.sqlite'));

// Create the cafes table
db.exec(`
  CREATE TABLE IF NOT EXISTS cafes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    address TEXT,
    city TEXT,
    state TEXT,
    zip TEXT,
    lat REAL,
    lng REAL,
    google_place_id TEXT,
    instagram TEXT,
    matcha_grade TEXT DEFAULT 'unknown',
    oat_milk INTEGER DEFAULT 0,
    wifi INTEGER DEFAULT 0,
    seating INTEGER DEFAULT 0,
    region TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Create saved_cafes table (for user pinning feature)
db.exec(`
  CREATE TABLE IF NOT EXISTS saved_cafes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cafe_id INTEGER,
    session_id TEXT,
    user_notes TEXT DEFAULT '',
    saved_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(cafe_id) REFERENCES cafes(id)
  );
`);

console.log('✅ Database tables created');