import React from 'react';
import './FilterBar.css';

export default function FilterBar({ filters, setFilters }) {
  const toggle = (key) => setFilters(f => ({ ...f, [key]: !f[key] }));
  const set = (key, val) => setFilters(f => ({ ...f, [key]: val }));

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <span className="filter-label">Region</span>
        <select
          value={filters.region}
          onChange={e => set('region', e.target.value)}
          className="filter-select"
        >
          <option value="">All</option>
          <option value="orange_county">Orange County</option>
          <option value="san_diego">San Diego</option>
        </select>
      </div>

      <div className="filter-group">
        <span className="filter-label">Matcha Grade</span>
        <select
          value={filters.matcha_grade}
          onChange={e => set('matcha_grade', e.target.value)}
          className="filter-select"
        >
          <option value="">Any</option>
          <option value="ceremonial">Ceremonial</option>
          <option value="culinary">Culinary</option>
          <option value="house_blend">House Blend</option>
        </select>
      </div>

      <div className="filter-chips">
        <button
          className={`chip ${filters.oat_milk ? 'chip--active' : ''}`}
          onClick={() => toggle('oat_milk')}
        >
          🥛 Oat Milk
        </button>
        <button
          className={`chip ${filters.wifi ? 'chip--active' : ''}`}
          onClick={() => toggle('wifi')}
        >
          📶 WiFi
        </button>
        <button
          className={`chip ${filters.seating ? 'chip--active' : ''}`}
          onClick={() => toggle('seating')}
        >
          🪑 Seating
        </button>
      </div>
    </div>
  );
}