const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const db = new Database(path.join(__dirname, 'matcha.sqlite'));

const csvPath = path.join(__dirname, '../data/cafes_seed.csv');
const csvContent = fs.readFileSync(csvPath, 'utf8');
const lines = csvContent.trim().split('\n');
const headers = lines[0].split(',').map(h => h.trim());

const insert = db.prepare(`
  INSERT OR IGNORE INTO cafes 
  (name, address, city, state, zip, lat, lng, google_place_id, instagram, 
   matcha_grade, oat_milk, wifi, seating, region)
  VALUES 
  (@name, @address, @city, @state, @zip, @lat, @lng, @google_place_id, @instagram,
   @matcha_grade, @oat_milk, @wifi, @seating, @region)
`);

let count = 0;
for (let i = 1; i < lines.length; i++) {
  const values = lines[i].split(',');
  const row = {};
  headers.forEach((h, idx) => {
    row[h] = values[idx]?.trim() || '';
  });

  if (!row.name) continue;

  ['oat_milk', 'wifi', 'seating'].forEach(col => {
    row[col] = row[col].toLowerCase().trim() === 'true' ? 1 : 0;
  });

  insert.run(row);
  count++;
}

console.log(`✅ Seeded ${count} cafes into database`);