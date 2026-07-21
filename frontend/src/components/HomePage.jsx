import React, { useState, useEffect } from 'react';
import './HomePage.css';

const MATCHA_FACTS = [
  "Ceremonial grade is stone-ground from the youngest tea leaves ✨",
  "One cup of matcha = ~70mg caffeine, released slowly over hours 🍃",
  "L-theanine in matcha promotes calm focus without the jitters 🧘",
  "Uji, Japan has been producing matcha since the 12th century 🏯",
];

export default function HomePage({ onGoToMap }) {
  const [cafes, setCafes] = useState([]);
  const [fact, setFact] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRandom();
    setFact(MATCHA_FACTS[Math.floor(Math.random() * MATCHA_FACTS.length)]);
  }, []);

  const fetchRandom = async () => {
    setLoading(true);
    const res = await fetch('http://localhost:3001/api/cafes');
    const all = await res.json();
    // Shuffle and pick 6
    const shuffled = all.sort(() => Math.random() - 0.5).slice(0, 6);
    setCafes(shuffled);
    setLoading(false);
  };

  const gradeColor = (grade) => ({
    ceremonial: '#3a6b4a',
    culinary: '#8b6f47',
    house_blend: '#5a8a6a',
  }[grade] || '#999');

  return (
    <div className="home">
      <div className="home-hero">
        <p className="home-eyebrow">today's picks ✦</p>
        <h2 className="home-title">find your cup</h2>
        <p className="home-fact">{fact}</p>
      </div>

      <div className="home-actions">
        <button className="btn-map" onClick={onGoToMap}>
          🗺 open the map
        </button>
        <button className="btn-reshuffle" onClick={fetchRandom}>
          ↻ reshuffle
        </button>
      </div>

      {loading ? (
        <p className="home-loading">steeping recommendations...</p>
      ) : (
        <div className="cafe-grid">
          {cafes.map(cafe => (
            <div key={cafe.id} className="cafe-card">
              <div className="card-top">
                <span
                  className="card-grade"
                  style={{ backgroundColor: gradeColor(cafe.matcha_grade) }}
                >
                  {cafe.matcha_grade?.replace('_', ' ')}
                </span>
                {cafe.oat_milk ? <span className="card-tag">🥛 oat milk</span> : null}
                {cafe.wifi ? <span className="card-tag">📶 wifi</span> : null}
              </div>
              <h3 className="card-name">{cafe.name}</h3>
              <p className="card-location">{cafe.city}</p>
              <button className="card-map-btn" onClick={onGoToMap}>
                view on map →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}